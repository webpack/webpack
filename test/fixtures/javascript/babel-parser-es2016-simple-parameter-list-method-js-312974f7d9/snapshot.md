## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] name[14,15] ([15,16] name[16,23] =[24,25] {[26,27] }[27,28] )[28,29] {[30,31] string[36,48|37,47]="use strict" ;[48,49] }[52,53] }[54,55] ;[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: VariableDeclaration[0,56] kind="var"
    declarations: VariableDeclarator[4,55]
      id: Identifier[4,7] name="obj"
      init: ObjectExpression[10,55]
        properties: Property[14,53] method kind="init"
          key: Identifier[14,15] name="a"
          value: FunctionExpression[15,53]
            params: AssignmentPattern[16,28]
              left: Identifier[16,23] name="options"
              right: ObjectExpression[26,28]
            body: BlockStatement[30,53]
              body: ExpressionStatement[36,49] directive="use strict"
                expression: Literal[36,48] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[15,16]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (2:3)
```
