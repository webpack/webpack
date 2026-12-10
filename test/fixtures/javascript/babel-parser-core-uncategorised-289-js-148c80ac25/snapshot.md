## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] function[18,26] name[27,32] ([32,33] )[33,34] {[35,36] string[37,49|38,48]="use strict" }[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="script"
  body: FunctionDeclaration[0,53]
    id: Identifier[9,13] name="eval"
    body: BlockStatement[16,53]
      body: FunctionDeclaration[18,51]
        id: Identifier[27,32] name="inner"
        body: BlockStatement[35,51]
          body: ExpressionStatement[37,49] directive="use strict"
            expression: Literal[37,49] value="use strict" raw="\"use strict\""
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:9)
```
