## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ([11,12] name[12,13] =[14,15] num[16,17] )[17,18] {[19,20] string[21,33|22,32]="use strict" }[34,35] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ClassDeclaration[0,37]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,37]
      body: MethodDefinition[10,35] kind="method"
        key: Identifier[10,11] name="m"
        value: FunctionExpression[11,35]
          params: AssignmentPattern[12,17]
            left: Identifier[12,13] name="a"
            right: Literal[16,17] value=1 raw="1"
          body: BlockStatement[19,35]
            body: ExpressionStatement[21,33] directive="use strict"
              expression: Literal[21,33] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[11,12]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:11)
```
