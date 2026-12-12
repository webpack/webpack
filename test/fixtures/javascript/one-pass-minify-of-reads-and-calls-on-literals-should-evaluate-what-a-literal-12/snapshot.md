## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] [[15,16] +/-[16,17] num[17,18] ][18,19] =[19,20] num[20,21] ,[21,22] name[22,27] .[27,28] name[28,37] [[37,38] num[38,39] ][39,40] =[40,41] num[41,42] ,[42,43] name[43,49] .[49,50] name[50,59] [[59,60] num[60,61] ][61,62] =[62,63] num[63,64] ,[64,65] name[65,72] .[72,73] name[73,76] ([76,77] [[77,78] num[78,79] ,[79,80] num[80,81] ][81,82] [[82,83] +/-[83,84] num[84,85] ][85,86] ,[86,87] [[87,88] num[88,89] ,[89,90] num[90,91] ][91,92] [[92,93] num[93,94] ][94,95] ,[95,96] void[96,100] num[101,102] ,[102,103] string[103,107|104,106]="ab" [[107,108] num[108,109] ][109,110] ,[110,111] void[111,115] num[116,117] )[117,118] ;[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body: ExpressionStatement[0,119]
    expression: SequenceExpression[0,118]
      expressions[0]: AssignmentExpression[0,21] operator="="
        left: MemberExpression[0,19] computed
          object: MemberExpression[0,15]
            object: Identifier[0,5] name="Array"
            property: Identifier[6,15] name="prototype"
          property: UnaryExpression[16,18] prefix operator="-"
            argument: Literal[17,18] value=1 raw="1"
        right: Literal[20,21] value=7 raw="7"
      expressions[1]: AssignmentExpression[22,42] operator="="
        left: MemberExpression[22,40] computed
          object: MemberExpression[22,37]
            object: Identifier[22,27] name="Array"
            property: Identifier[28,37] name="prototype"
          property: Literal[38,39] value=5 raw="5"
        right: Literal[41,42] value=8 raw="8"
      expressions[2]: AssignmentExpression[43,64] operator="="
        left: MemberExpression[43,62] computed
          object: MemberExpression[43,59]
            object: Identifier[43,49] name="String"
            property: Identifier[50,59] name="prototype"
          property: Literal[60,61] value=3 raw="3"
        right: Literal[63,64] value=9 raw="9"
      expressions[3]: CallExpression[65,118]
        callee: MemberExpression[65,76]
          object: Identifier[65,72] name="console"
          property: Identifier[73,76] name="log"
        arguments[0]: MemberExpression[77,86] computed
          object: ArrayExpression[77,82]
            elements[0]: Literal[78,79] value=1 raw="1"
            elements[1]: Literal[80,81] value=2 raw="2"
          property: UnaryExpression[83,85] prefix operator="-"
            argument: Literal[84,85] value=1 raw="1"
        arguments[1]: MemberExpression[87,95] computed
          object: ArrayExpression[87,92]
            elements[0]: Literal[88,89] value=1 raw="1"
            elements[1]: Literal[90,91] value=2 raw="2"
          property: Literal[93,94] value=5 raw="5"
        arguments[2]: UnaryExpression[96,102] prefix operator="void"
          argument: Literal[101,102] value=0 raw="0"
        arguments[3]: MemberExpression[103,110] computed
          object: Literal[103,107] value="ab" raw="\"ab\""
          property: Literal[108,109] value=3 raw="3"
        arguments[4]: UnaryExpression[111,117] prefix operator="void"
          argument: Literal[116,117] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
Array.prototype[-1] = 7,
Array.prototype[5] = 8,
String.prototype[3] = 9,
console.log([1, 2][-1], [1, 2][5], void 0, "ab"[3], void 0);
```

## prints {"mode":"minify"}: code

```
Array.prototype[-1]=7,Array.prototype[5]=8,String.prototype[3]=9,console.log([1,2][-1],[1,2][5],void 0,"ab"[3],void 0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype[-1]=7,Array.prototype[5]=8,String.prototype[3]=9,console.log([1,2][-1],[1,2][5],void 0,"ab"[3],void 0);
```

## prints {"mode":"copy"}: code

```
Array.prototype[-1]=7,Array.prototype[5]=8,String.prototype[3]=9,console.log([1,2][-1],[1,2][5],void 0,"ab"[3],void 0);
```
