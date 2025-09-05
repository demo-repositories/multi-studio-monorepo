export const createStructure = (S: any, market?: string) =>
  S.list()
    .title("Content")
    .items([
      // Posts grouped by category
      S.listItem()
        .title("Posts by Category")
        .child(
          S.list()
            .title("Posts by Category")
            .items([
              // All posts
              S.listItem()
                .title("All Posts")
                .child(
                  S.documentTypeList("post")
                    .title("All Posts")
                    .filter('_type == "post" && market == $market')
                    .params({ market })
                    .initialValueTemplates([
                      S.initialValueTemplateItem("post-with-market", {
                        market,
                      }),
                    ])
                ),

              S.divider(),

              // Posts grouped by each category (dynamically generated)
              S.listItem()
                .title("By Category")
                .child(
                  S.documentTypeList("category")
                    .title("Categories")
                    .filter('_type == "category" && market == $market')
                    .params({ market })
                    .child((categoryId: string) =>
                      S.documentTypeList("post")
                        .title("Posts")
                        .filter(
                          '_type == "post" && references($categoryId) && market == $market'
                        )
                        .params({ categoryId, market })
                        .initialValueTemplates([
                          S.initialValueTemplateItem("post-with-category", {
                            categoryId,
                            market,
                          }),
                        ])
                    )
                ),

              S.divider(),

              // Uncategorized posts
              S.listItem()
                .title("Uncategorized Posts")
                .child(
                  S.documentTypeList("post")
                    .title("Uncategorized Posts")
                    .filter(
                      '_type == "post" && (!defined(categories) || count(categories) == 0) && market == $market'
                    )
                    .params({ market })
                    .initialValueTemplates([
                      S.initialValueTemplateItem("post-with-market", {
                        market,
                      }),
                    ])
                ),
            ])
        ),

      S.divider(),

      // Other document types
      S.listItem()
        .title("Categories")
        .child(
          S.documentTypeList("category")
            .title("Categories")
            .filter('_type == "category" && market == $market')
            .params({ market })
            .initialValueTemplates([
              S.initialValueTemplateItem("category-with-market", {
                market,
              }),
            ])
        ),

      S.listItem()
        .title("Authors")
        .child(
          S.documentTypeList("author")
            .title("Authors")
            .filter('_type == "author" && market == $market')
            .params({ market })
            .initialValueTemplates([
              S.initialValueTemplateItem("author-with-market", {
                market,
              }),
            ])
        ),

      // Show other document types that aren't explicitly handled above
      ...S.documentTypeListItems().filter(
        (listItem: any) =>
          !["post", "category", "author"].includes(listItem.getId() || "")
      ),
    ]);
