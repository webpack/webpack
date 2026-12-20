## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] ,[19,20] name[20,21] )[21,22] {[22,23] return[23,29] [[29,30] name[30,31] ?[31,32] name[32,33] [[33,34] string[34,40|35,39]="read" ][40,41] ([41,42] )[42,43] :[43,44] name[44,45] .[45,46] name[46,50] ([50,51] )[51,52] ,[52,53] num[53,54] +/-[54,55] ([55,56] name[56,57] ([57,58] name[58,59] )[59,60] ?[60,61] name[61,62] .[62,63] name[63,67] ([67,68] )[68,69] :[69,70] name[70,71] .[71,72] name[72,76] ([76,77] )[77,78] )[78,79] ,[79,80] name[80,81] ([81,82] name[82,83] ([83,84] name[84,85] )[85,86] ?[86,87] name[87,88] .[88,89] name[89,90] :[90,91] name[91,92] .[92,93] name[93,94] )[94,95] ,[95,96] ([96,97] name[97,98] ?[98,99] name[99,100] .[100,101] name[101,102] :[102,103] name[103,104] .[104,105] name[105,106] )[106,107] ([107,108] )[108,109] ,[109,110] delete[110,116] ([116,117] name[117,118] ?[118,119] name[119,120] .[120,121] name[121,122] :[122,123] name[123,124] .[124,125] name[125,126] )[126,127] ,[127,128] typeof[128,134] ([134,135] name[135,136] ?[136,137] name[137,138] :[138,139] name[139,140] )[140,141] ][141,142] }[142,143] export[143,149] function[150,158] name[159,160] ([160,161] name[161,162] ,[162,163] name[163,164] )[164,165] {[165,166] name[166,167] ?[167,168] name[168,169] .[169,170] name[170,171] ([171,172] )[172,173] :[173,174] name[174,175] .[175,176] name[176,177] ([177,178] )[178,179] ;[179,180] name[180,181] ([181,182] name[182,183] )[183,184] ?[184,185] name[185,186] .[186,187] name[187,188] ([188,189] )[189,190] :[190,191] name[191,192] .[192,193] name[193,194] ([194,195] )[195,196] }[196,197] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: ExportNamedDeclaration[0,143]
    declaration: FunctionDeclaration[7,143]
      id: Identifier[16,17] name="q"
      params[0]: Identifier[18,19] name="x"
      params[1]: Identifier[20,21] name="o"
      body: BlockStatement[22,143]
        body: ReturnStatement[23,142]
          argument: ArrayExpression[29,142]
            elements[0]: ConditionalExpression[30,52]
              test: Identifier[30,31] name="x"
              consequent: CallExpression[32,43]
                callee: MemberExpression[32,41] computed
                  object: Identifier[32,33] name="o"
                  property: Literal[34,40] value="read" raw="\"read\""
              alternate: CallExpression[44,52]
                callee: MemberExpression[44,50]
                  object: Identifier[44,45] name="o"
                  property: Identifier[46,50] name="read"
            elements[1]: BinaryExpression[53,79] operator="+"
              left: Literal[53,54] value=1 raw="1"
              right: ConditionalExpression[56,78]
                test: CallExpression[56,60]
                  callee: Identifier[56,57] name="g"
                  arguments: Identifier[58,59] name="x"
                consequent: CallExpression[61,69]
                  callee: MemberExpression[61,67]
                    object: Identifier[61,62] name="o"
                    property: Identifier[63,67] name="read"
                alternate: CallExpression[70,78]
                  callee: MemberExpression[70,76]
                    object: Identifier[70,71] name="o"
                    property: Identifier[72,76] name="read"
            elements[2]: CallExpression[80,95]
              callee: Identifier[80,81] name="f"
              arguments: ConditionalExpression[82,94]
                test: CallExpression[82,86]
                  callee: Identifier[82,83] name="g"
                  arguments: Identifier[84,85] name="x"
                consequent: MemberExpression[87,90]
                  object: Identifier[87,88] name="o"
                  property: Identifier[89,90] name="r"
                alternate: MemberExpression[91,94]
                  object: Identifier[91,92] name="o"
                  property: Identifier[93,94] name="r"
            elements[3]: CallExpression[96,109]
              callee: ConditionalExpression[97,106]
                test: Identifier[97,98] name="x"
                consequent: MemberExpression[99,102]
                  object: Identifier[99,100] name="o"
                  property: Identifier[101,102] name="f"
                alternate: MemberExpression[103,106]
                  object: Identifier[103,104] name="o"
                  property: Identifier[105,106] name="f"
            elements[4]: UnaryExpression[110,127] prefix operator="delete"
              argument: ConditionalExpression[117,126]
                test: Identifier[117,118] name="x"
                consequent: MemberExpression[119,122]
                  object: Identifier[119,120] name="o"
                  property: Identifier[121,122] name="f"
                alternate: MemberExpression[123,126]
                  object: Identifier[123,124] name="o"
                  property: Identifier[125,126] name="f"
            elements[5]: UnaryExpression[128,141] prefix operator="typeof"
              argument: ConditionalExpression[135,140]
                test: Identifier[135,136] name="x"
                consequent: Identifier[137,138] name="y"
                alternate: Identifier[139,140] name="y"
  body[1]: ExportNamedDeclaration[143,197]
    declaration: FunctionDeclaration[150,197]
      id: Identifier[159,160] name="s"
      params[0]: Identifier[161,162] name="x"
      params[1]: Identifier[163,164] name="o"
      body: BlockStatement[165,197]
        body[0]: ExpressionStatement[166,180]
          expression: ConditionalExpression[166,179]
            test: Identifier[166,167] name="x"
            consequent: CallExpression[168,173]
              callee: MemberExpression[168,171]
                object: Identifier[168,169] name="o"
                property: Identifier[170,171] name="f"
            alternate: CallExpression[174,179]
              callee: MemberExpression[174,177]
                object: Identifier[174,175] name="o"
                property: Identifier[176,177] name="f"
        body[1]: ExpressionStatement[180,196]
          expression: ConditionalExpression[180,196]
            test: CallExpression[180,184]
              callee: Identifier[180,181] name="g"
              arguments: Identifier[182,183] name="x"
            consequent: CallExpression[185,190]
              callee: MemberExpression[185,188]
                object: Identifier[185,186] name="o"
                property: Identifier[187,188] name="f"
            alternate: CallExpression[191,196]
              callee: MemberExpression[191,194]
                object: Identifier[191,192] name="o"
                property: Identifier[193,194] name="f"
```

## prints {"mode":"beautify"}: code

```
export function q(x, o) {
  return [
    x ? o["read"]() : o.read(),
    1 + (g(x) ? o.read() : o.read()),
    f(g(x) ? o.r : o.r),
    (x ? o.f : o.f)(),
    delete (x ? o.f : o.f),
    typeof (x ? y : y)
  ];
}
export function s(x, o) {
  x ? o.f() : o.f();
  g(x) ? o.f() : o.f();
}
```

## prints {"mode":"minify"}: code

```
export function q(x,o){return[x?o["read"]():o.read(),1+(g(x)?o.read():o.read()),f(g(x)?o.r:o.r),(x?o.f:o.f)(),delete(x?o.f:o.f),typeof(x?y:y)]}export function s(x,o){x?o.f():o.f();g(x)?o.f():o.f()}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function q(o,x){return[x.read(),1+(g(o),x.read()),f((g(o),x.r)),(0,x.f)(),(x.f,!0),typeof(o?y:y)]}export function s(o,f){f.f(),g(o),f.f()}
```

## prints {"mode":"copy"}: code

```
export function q(x,o){return[x?o["read"]():o.read(),1+(g(x)?o.read():o.read()),f(g(x)?o.r:o.r),(x?o.f:o.f)(),delete(x?o.f:o.f),typeof(x?y:y)]}export function s(x,o){x?o.f():o.f();g(x)?o.f():o.f()}
```
