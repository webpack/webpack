## tokenizes: tokens

```
comment[0,71|2,71|0,2]// var[72,75] name[76,77] =[78,79] ([80,81] [[81,82] ...[82,85] name[85,86] ][86,87] ,[87,88] [[89,90] name[90,91] ][91,92] )[92,93] =>[94,96] num[97,98] ;[98,99] var[100,103] name[104,105] =[106,107] ([108,109] [[109,110] ...[110,113] [[113,114] name[114,115] ][115,116] ][116,117] )[117,118] =>[119,121] num[122,123] ;[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: VariableDeclaration[72,99] kind="var"
    declarations: VariableDeclarator[76,98]
      id: Identifier[76,77] name="f"
      init: ArrowFunctionExpression[80,98] expression
        params[0]: ArrayPattern[81,87]
          elements: RestElement[82,86]
            argument: Identifier[85,86] name="a"
        params[1]: ArrayPattern[89,92]
          elements: Identifier[90,91] name="b"
        body: Literal[97,98] value=0 raw="0"
  body[1]: VariableDeclaration[100,124] kind="var"
    declarations: VariableDeclarator[104,123]
      id: Identifier[104,105] name="g"
      init: ArrowFunctionExpression[108,123] expression
        params: ArrayPattern[109,117]
          elements: RestElement[110,116]
            argument: ArrayPattern[113,116]
              elements: Identifier[114,115] name="c"
        body: Literal[122,123] value=0 raw="0"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
var f=([...a],[b])=>0;var g=([...[c]])=>0;
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":6},"fields":["childCount"]}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":6},"fields":["childCount"]}: errors

```
error[113,114]:unexpected-token
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":6},"fields":["childCount"]}: fields

```
throws: Unexpected token (3:13)
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":7},"fields":["childCount"]}: tree

```
Program[0,125] sourceType="module"
  body[0]: VariableDeclaration[72,99] kind="var"
    declarations: VariableDeclarator[76,98]
      id: Identifier[76,77] name="f"
      init: ArrowFunctionExpression[80,98] expression
        params[0]: ArrayPattern[81,87]
          elements: RestElement[82,86]
            argument: Identifier[85,86] name="a"
        params[1]: ArrayPattern[89,92]
          elements: Identifier[90,91] name="b"
        body: Literal[97,98] value=0 raw="0"
  body[1]: VariableDeclaration[100,124] kind="var"
    declarations: VariableDeclarator[104,123]
      id: Identifier[104,105] name="g"
      init: ArrowFunctionExpression[108,123] expression
        params: ArrayPattern[109,117]
          elements: RestElement[110,116]
            argument: ArrayPattern[113,116]
              elements: Identifier[114,115] name="c"
        body: Literal[122,123] value=0 raw="0"
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":7},"fields":["childCount"]}: fields

```
Program[0,125] childCount=2
  VariableDeclaration[72,99] childCount=1
    VariableDeclarator[76,98] childCount=2
      Identifier[76,77] childCount=0
      ArrowFunctionExpression[80,98] childCount=3
        ArrayPattern[81,87] childCount=1
          RestElement[82,86] childCount=1
            Identifier[85,86] childCount=0
        ArrayPattern[89,92] childCount=1
          Identifier[90,91] childCount=0
        Literal[97,98] childCount=0
  VariableDeclaration[100,124] childCount=1
    VariableDeclarator[104,123] childCount=2
      Identifier[104,105] childCount=0
      ArrowFunctionExpression[108,123] childCount=2
        ArrayPattern[109,117] childCount=1
          RestElement[110,116] childCount=1
            ArrayPattern[113,116] childCount=1
              Identifier[114,115] childCount=0
        Literal[122,123] childCount=0
```
