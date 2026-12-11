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

## prints {"mode":"beautify"}: code

```
var f = ([...a], [b]) => 0;
var g = ([...[c]]) => 0;
```

## prints {"mode":"minify"}: code

```
var f=([...a],[b])=>0;var g=([...[c]])=>0;
```

## parses {"options":{"ecmaVersion":6}}: tree

```
undefined
```

## parses {"options":{"ecmaVersion":6}}: errors

```
error[113,114]:unexpected-token
```

## prints {"mode":"copy"}: code

```
// ES2015 binds a rest element to a name only; ES2016 to a pattern too.
var f = ([...a], [b]) => 0;
var g = ([...[c]]) => 0;

```
