## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] *[14,15] name[16,17] ([17,18] name[18,25] =[26,27] {[28,29] }[29,30] )[30,31] {[32,33] string[38,50|39,49]="use strict" ;[50,51] }[54,55] }[56,57] ;[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: VariableDeclaration[0,58] kind="var"
    declarations: VariableDeclarator[4,57]
      id: Identifier[4,7] name="obj"
      init: ObjectExpression[10,57]
        properties: Property[14,55] method kind="init"
          key: Identifier[16,17] name="a"
          value: FunctionExpression[17,55] generator
            params: AssignmentPattern[18,30]
              left: Identifier[18,25] name="options"
              right: ObjectExpression[28,30]
            body: BlockStatement[32,55]
              body: ExpressionStatement[38,51] directive="use strict"
                expression: Literal[38,50] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[17,18]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (2:5)
```
