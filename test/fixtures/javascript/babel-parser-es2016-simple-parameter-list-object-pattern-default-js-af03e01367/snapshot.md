## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,20] ,[20,21] name[22,29] }[30,31] =[32,33] {[34,35] }[35,36] )[36,37] {[38,39] string[42,54|43,53]="use strict" ;[54,55] }[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="a"
    params: AssignmentPattern[11,36]
      left: ObjectPattern[11,31]
        properties[0]: Property[13,20] shorthand kind="init"
          key: Identifier[13,20] name="option1"
          value: Identifier[13,20] name="option1"
        properties[1]: Property[22,29] shorthand kind="init"
          key: Identifier[22,29] name="option2"
          value: Identifier[22,29] name="option2"
      right: ObjectExpression[34,36]
    body: BlockStatement[38,57]
      body: ExpressionStatement[42,55] directive="use strict"
        expression: Literal[42,54] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[0,8]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:0)
```
