## tokenizes: tokens

```
const[0,5] name[6,21] =[22,23] name[24,29] ([30,31] )[31,32] =>[33,35] ([38,39] name[39,44] ([49,50] name[50,55] ([56,57] name[64,69] name[70,84] ([84,85] name[85,117] )[117,118] )[123,124] .[124,125] name[125,133] ([133,134] string[134,148|135,147]="My bookmarks" )[148,149] )[152,153] .[153,154] name[154,165] ([165,166] )[166,167] )[170,171] .[171,172] name[172,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body: VariableDeclaration[0,178] kind="const"
    declarations: VariableDeclarator[6,178]
      id: Identifier[6,21] name="getAccountCount"
      init: ArrowFunctionExpression[24,178] expression async
        body: MemberExpression[38,178]
          object: AwaitExpression[39,167]
            argument: CallExpression[49,167]
              callee: MemberExpression[49,165]
                object: AwaitExpression[50,149]
                  argument: CallExpression[56,149]
                    callee: MemberExpression[56,133]
                      object: AwaitExpression[64,118]
                        argument: CallExpression[70,118]
                          callee: Identifier[70,84] name="focusOnSection"
                          arguments: Identifier[85,117] name="BOOKMARKED_PROJECTS_SECTION_NAME"
                      property: Identifier[125,133] name="findItem"
                    arguments: Literal[134,148] value="My bookmarks" raw="\"My bookmarks\""
                property: Identifier[154,165] name="getChildren"
          property: Identifier[172,178] name="length"
```

## prints {"mode":"beautify"}: code

```
const getAccountCount =
  async () => (
    await (
      await (await focusOnSection(BOOKMARKED_PROJECTS_SECTION_NAME)).findItem(
        "My bookmarks"
      )
    ).getChildren()
  ).length;
```

## prints {"mode":"minify"}: code

```
const getAccountCount=async()=>(await(await(await focusOnSection(BOOKMARKED_PROJECTS_SECTION_NAME)).findItem("My bookmarks")).getChildren()).length;
```

## prints {"mode":"copy"}: code

```
const getAccountCount = async () =>
  (await
    (await (
      await focusOnSection(BOOKMARKED_PROJECTS_SECTION_NAME)
    ).findItem("My bookmarks")
  ).getChildren()
  ).length

```
