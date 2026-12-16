## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] ([19,20] )[20,21] {[22,23] try[24,27] {[28,29] throw[30,35] [[36,37] num[37,38] ,[38,39] num[40,41] ][41,42] }[43,44] catch[45,50] ([51,52] {[52,53] name[54,60] :[60,61] name[62,63] ,[63,64] num[65,66] :[66,67] name[68,69] }[70,71] )[71,72] {[73,74] return[75,81] name[82,83] +/-[84,85] name[86,87] }[88,89] }[90,91] )[91,92] ([92,93] )[93,94] ;[94,95] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body: ExpressionStatement[0,95]
    expression: AssignmentExpression[0,94] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,94]
        callee: FunctionExpression[10,91]
          body: BlockStatement[22,91]
            body: TryStatement[24,89]
              block: BlockStatement[28,44]
                body: ThrowStatement[30,42]
                  argument: ArrayExpression[36,42]
                    elements[0]: Literal[37,38] value=1 raw="1"
                    elements[1]: Literal[40,41] value=2 raw="2"
              handler: CatchClause[45,89]
                param: ObjectPattern[52,71]
                  properties[0]: Property[54,63] kind="init"
                    key: Identifier[54,60] name="length"
                    value: Identifier[62,63] name="n"
                  properties[1]: Property[65,69] kind="init"
                    key: Literal[65,66] value=0 raw="0"
                    value: Identifier[68,69] name="z"
                body: BlockStatement[73,89]
                  body: ReturnStatement[75,87]
                    argument: BinaryExpression[82,87] operator="+"
                      left: Identifier[82,83] name="n"
                      right: Identifier[86,87] name="z"
```

## prints {"mode":"beautify"}: code

```
result =
  function () {
    try {
      throw [1, 2];
    } catch ({ length: n, 0: z }) {
      return n + z;
    }
  }();
```

## prints {"mode":"minify"}: code

```
result=function(){try{throw[1,2]}catch({length:n,0:z}){return n+z}}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=function(){try{throw[1,2]}catch({length:t,0:n}){return t+n}}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=function(){try{throw[1,2]}catch({length:t,0:n}){return t+n}}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=function(){try{throw[1,2]}catch({length:t,0:n}){return t+n}}();
```

## prints {"mode":"copy"}: code

```
result = (function () { try { throw [1, 2] } catch ({ length: n, 0: z }) { return n + z } })();
```
