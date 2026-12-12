## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] typeof[21,27] ([27,28] num[28,29] ,[29,30] name[30,31] )[31,32] ,[32,33] typeof[33,39] ([39,40] num[40,41] ,[41,42] name[42,43] .[43,44] name[44,45] )[45,46] ,[46,47] typeof[47,53] ([53,54] num[54,55] ,[55,56] name[56,57] )[57,58] ,[58,59] typeof[59,65] ([65,66] name[66,67] ([67,68] )[68,69] ,[69,70] name[70,71] )[71,72] ][72,73] }[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: FunctionDeclaration[0,74]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,74]
      body: ReturnStatement[14,73]
        argument: ArrayExpression[20,73]
          elements[0]: UnaryExpression[21,32] prefix operator="typeof"
            argument: SequenceExpression[28,31]
              expressions[0]: Literal[28,29] value=0 raw="0"
              expressions[1]: Identifier[30,31] name="o"
          elements[1]: UnaryExpression[33,46] prefix operator="typeof"
            argument: SequenceExpression[40,45]
              expressions[0]: Literal[40,41] value=0 raw="0"
              expressions[1]: MemberExpression[42,45]
                object: Identifier[42,43] name="o"
                property: Identifier[44,45] name="x"
          elements[2]: UnaryExpression[47,58] prefix operator="typeof"
            argument: SequenceExpression[54,57]
              expressions[0]: Literal[54,55] value=0 raw="0"
              expressions[1]: Identifier[56,57] name="u"
          elements[3]: UnaryExpression[59,72] prefix operator="typeof"
            argument: SequenceExpression[66,71]
              expressions[0]: CallExpression[66,69]
                callee: Identifier[66,67] name="g"
              expressions[1]: Identifier[70,71] name="o"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  return [typeof (0, o), typeof (0, o.x), typeof (0, u), typeof (g(), o)];
}
```

## prints {"mode":"minify"}: code

```
function f(o){return[typeof(0,o),typeof(0,o.x),typeof(0,u),typeof(g(),o)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o){return[typeof o,typeof o.x,typeof(0,u),typeof(g(),o)]}
```

## prints {"mode":"copy"}: code

```
function f(o){return[typeof(0,o),typeof(0,o.x),typeof(0,u),typeof(g(),o)]}
```
