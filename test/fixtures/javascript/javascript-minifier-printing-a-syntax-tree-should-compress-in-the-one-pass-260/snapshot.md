## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] for[16,19] ([19,20] ;[20,21] name[21,22] ;[22,23] num[23,24] ,[24,25] name[25,26] ++/--[26,28] ,[28,29] num[29,30] )[30,31] name[31,32] ([32,33] )[33,34] ,[34,35] num[35,36] ,[36,37] name[37,38] ([38,39] )[39,40] ;[40,41] return[41,47] [[47,48] ([48,49] num[49,50] ,[50,51] name[51,52] .[52,53] name[53,54] )[54,55] ,[55,56] ([56,57] num[57,58] ,[58,59] num[59,60] ,[60,61] name[61,62] .[62,63] name[63,64] )[64,65] ([65,66] )[66,67] ,[67,68] ([68,69] name[69,70] ([70,71] )[71,72] ,[72,73] num[73,74] ,[74,75] num[75,76] )[76,77] ][77,78] }[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="n"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,79]
      body[0]: ForStatement[16,41]
        test: Identifier[21,22] name="n"
        update: SequenceExpression[23,30]
          expressions[0]: Literal[23,24] value=0 raw="0"
          expressions[1]: UpdateExpression[25,28] operator="--"
            argument: Identifier[25,26] name="n"
          expressions[2]: Literal[29,30] value=0 raw="0"
        body: ExpressionStatement[31,41]
          expression: SequenceExpression[31,40]
            expressions[0]: CallExpression[31,34]
              callee: Identifier[31,32] name="a"
            expressions[1]: Literal[35,36] value=0 raw="0"
            expressions[2]: CallExpression[37,40]
              callee: Identifier[37,38] name="b"
      body[1]: ReturnStatement[41,78]
        argument: ArrayExpression[47,78]
          elements[0]: SequenceExpression[49,54]
            expressions[0]: Literal[49,50] value=1 raw="1"
            expressions[1]: MemberExpression[51,54]
              object: Identifier[51,52] name="o"
              property: Identifier[53,54] name="m"
          elements[1]: CallExpression[56,67]
            callee: SequenceExpression[57,64]
              expressions[0]: Literal[57,58] value=1 raw="1"
              expressions[1]: Literal[59,60] value=2 raw="2"
              expressions[2]: MemberExpression[61,64]
                object: Identifier[61,62] name="o"
                property: Identifier[63,64] name="m"
          elements[2]: SequenceExpression[69,76]
            expressions[0]: CallExpression[69,72]
              callee: Identifier[69,70] name="a"
            expressions[1]: Literal[73,74] value=0 raw="0"
            expressions[2]: Literal[75,76] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(n, o) {
  for (;n; 0, n--, 0) a(), 0, b();
  return [(1, o.m), (1, 2, o.m)(), (a(), 0, 1)];
}
```

## prints {"mode":"minify"}: code

```
function f(n,o){for(;n;0,n--,0)a(),0,b();return[(1,o.m),(1,2,o.m)(),(a(),0,1)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,o){for(;n;n--)a(),b();return[o.m,(0,o.m)(),(a(),1)]}
```

## prints {"mode":"copy"}: code

```
function f(n,o){for(;n;0,n--,0)a(),0,b();return[(1,o.m),(1,2,o.m)(),(a(),0,1)]}
```
