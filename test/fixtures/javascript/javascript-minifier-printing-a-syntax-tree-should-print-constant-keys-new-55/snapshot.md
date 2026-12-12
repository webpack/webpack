## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] ,[19,20] name[20,21] ,[21,22] name[22,23] )[23,24] {[24,25] [[25,26] name[26,27] ][27,28] [[28,29] num[29,30] ][30,31] =[31,32] num[32,33] ;[33,34] name[34,35] [[35,36] [[36,37] string[37,40|38,39]="a" ][40,41] [[41,42] num[42,43] ][43,44] ][44,45] =[45,46] num[46,47] ;[47,48] return[48,54] [[54,55] [[55,56] num[56,57] ,[57,58] name[58,59] ][59,60] [[60,61] num[61,62] ][62,63] ,[63,64] [[64,65] name[65,66] ][66,67] [[67,68] num[68,69] ][69,70] ([70,71] )[71,72] ,[72,73] [[73,74] num[74,75] ][75,76] [[76,77] num[77,78] ][78,79] ,[79,80] {[80,81] [[81,82] [[82,83] string[83,86|84,85]="b" ][86,87] [[87,88] num[88,89] ][89,90] ][90,91] :[91,92] name[92,93] }[93,94] ,[94,95] [[95,96] ...[96,99] [[99,100] [[100,101] num[101,102] ,[102,103] num[103,104] ][104,105] ][105,106] [[106,107] num[107,108] ][108,109] ][109,110] ,[110,111] [[111,112] name[112,113] ,[113,114] name[114,115] ([115,116] )[116,117] ][117,118] [[118,119] num[119,120] ][120,121] ,[121,122] delete[122,128] [[128,129] name[129,130] ][130,131] [[131,132] num[132,133] ][133,134] ][134,135] }[135,136] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body: ExportNamedDeclaration[0,136]
    declaration: FunctionDeclaration[7,136]
      id: Identifier[16,17] name="p"
      params[0]: Identifier[18,19] name="e"
      params[1]: Identifier[20,21] name="o"
      params[2]: Identifier[22,23] name="f"
      body: BlockStatement[24,136]
        body[0]: ExpressionStatement[25,34]
          expression: AssignmentExpression[25,33] operator="="
            left: MemberExpression[25,31] computed
              object: ArrayExpression[25,28]
                elements: Identifier[26,27] name="e"
              property: Literal[29,30] value=0 raw="0"
            right: Literal[32,33] value=2 raw="2"
        body[1]: ExpressionStatement[34,48]
          expression: AssignmentExpression[34,47] operator="="
            left: MemberExpression[34,45] computed
              object: Identifier[34,35] name="o"
              property: MemberExpression[36,44] computed
                object: ArrayExpression[36,41]
                  elements: Literal[37,40] value="a" raw="'a'"
                property: Literal[42,43] value=0 raw="0"
            right: Literal[46,47] value=3 raw="3"
        body[2]: ReturnStatement[48,135]
          argument: ArrayExpression[54,135]
            elements[0]: MemberExpression[55,63] computed
              object: ArrayExpression[55,60]
                elements[0]: Literal[56,57] value=1 raw="1"
                elements[1]: Identifier[58,59] name="e"
              property: Literal[61,62] value=1 raw="1"
            elements[1]: CallExpression[64,72]
              callee: MemberExpression[64,70] computed
                object: ArrayExpression[64,67]
                  elements: Identifier[65,66] name="f"
                property: Literal[68,69] value=0 raw="0"
            elements[2]: MemberExpression[73,79] computed
              object: ArrayExpression[73,76]
                elements: Literal[74,75] value=2 raw="2"
              property: Literal[77,78] value=0 raw="0"
            elements[3]: ObjectExpression[80,94]
              properties: Property[81,93] computed kind="init"
                key: MemberExpression[82,90] computed
                  object: ArrayExpression[82,87]
                    elements: Literal[83,86] value="b" raw="'b'"
                  property: Literal[88,89] value=0 raw="0"
                value: Identifier[92,93] name="e"
            elements[4]: ArrayExpression[95,110]
              elements: SpreadElement[96,109]
                argument: MemberExpression[99,109] computed
                  object: ArrayExpression[99,106]
                    elements: ArrayExpression[100,105]
                      elements[0]: Literal[101,102] value=2 raw="2"
                      elements[1]: Literal[103,104] value=3 raw="3"
                  property: Literal[107,108] value=0 raw="0"
            elements[5]: MemberExpression[111,121] computed
              object: ArrayExpression[111,118]
                elements[0]: Identifier[112,113] name="e"
                elements[1]: CallExpression[114,117]
                  callee: Identifier[114,115] name="f"
              property: Literal[119,120] value=0 raw="0"
            elements[6]: UnaryExpression[122,134] prefix operator="delete"
              argument: MemberExpression[128,134] computed
                object: ArrayExpression[128,131]
                  elements: Identifier[129,130] name="e"
                property: Literal[132,133] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
export function p(e, o, f) {
  [e][0] = 2;
  o[["a"][0]] = 3;
  return [
    [1, e][1],
    [f][0](),
    [2][0],
    { [["b"][0]]: e },
    [...[[2, 3]][0]],
    [e, f()][0],
    delete [e][0]
  ];
}
```

## prints {"mode":"minify"}: code

```
export function p(e,o,f){[e][0]=2;o[["a"][0]]=3;return[[1,e][1],[f][0](),[2][0],{[["b"][0]]:e},[...[[2,3]][0]],[e,f()][0],delete[e][0]]}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function p(e,f,o){f.a=3;return[e,[o][0](),2,{b:e},[...[2,3]],[e,o()][0],delete[e][0]]}
```

## prints {"mode":"copy"}: code

```
export function p(e,o,f){[e][0]=2;o[['a'][0]]=3;return[[1,e][1],[f][0](),[2][0],{[['b'][0]]:e},[...[[2,3]][0]],[e,f()][0],delete[e][0]]}
```
