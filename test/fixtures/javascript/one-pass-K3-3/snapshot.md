## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] !/~[8,9] !/~[9,10] ([10,11] name[11,12] ==/!=/===/!==[13,15] name[16,17] ||[18,20] name[21,22] ==/!=/===/!==[23,25] name[26,27] )[27,28] ;[28,29] var[30,33] name[34,35] =[36,37] !/~[38,39] !/~[39,40] ([40,41] name[41,42] ==/!=/===/!==[43,45] name[46,47] &&[48,50] ([51,52] name[52,53] </>/<=/>=[54,55] name[56,57] ||[58,60] name[61,62] in[63,65] name[66,67] )[67,68] )[68,69] ;[69,70] var[71,74] name[75,76] =[77,78] !/~[79,80] !/~[80,81] ([81,82] name[82,83] ==/!=/===/!==[84,86] name[87,88] ?[89,90] name[91,92] ==/!=/===/!==[93,95] name[96,97] :[98,99] !/~[100,101] name[101,102] )[102,103] ;[103,104] var[105,108] name[109,110] =[111,112] !/~[113,114] !/~[114,115] ([115,116] name[116,117] ==/!=/===/!==[118,120] name[121,122] ||[123,125] name[126,127] )[127,128] ;[128,129] var[130,133] name[134,135] =[136,137] [[138,139] !/~[139,140] !/~[140,141] ([141,142] name[142,143] ([143,144] name[144,145] ,[145,146] name[147,148] )[148,149] ==/!=/===/!==[150,152] name[153,154] ||[155,157] name[158,159] ==/!=/===/!==[160,162] name[163,164] )[164,165] ][165,166] ;[166,167] var[168,171] name[172,173] =[174,175] name[176,177] &&[178,180] !/~[181,182] !/~[182,183] ([183,184] name[184,185] ==/!=/===/!==[186,188] name[189,190] ||[191,193] name[194,195] ==/!=/===/!==[196,198] name[199,200] )[200,201] ;[201,202] var[203,206] name[207,208] =[209,210] name[211,218] ([218,219] name[219,220] ==/!=/===/!==[221,223] name[224,225] ||[226,228] name[229,230] ==/!=/===/!==[231,233] name[234,235] )[235,236] ;[236,237] var[238,241] name[242,243] =[244,245] !/~[246,247] !/~[247,248] ([248,249] name[249,250] ==/!=/===/!==[251,253] name[254,255] ||[256,258] name[259,260] ==/!=/===/!==[261,263] name[264,265] )[265,266] +/-[267,268] num[269,270] ;[270,271] name[272,279] .[279,280] name[280,283] ([283,284] name[284,285] ,[285,286] name[287,288] ,[288,289] name[290,291] ,[291,292] name[293,294] ,[294,295] name[296,297] ,[297,298] name[299,300] ,[300,301] name[302,303] ,[303,304] name[305,306] )[306,307] ;[307,308] end=309
```

## parses: tree

```
Program[0,309] sourceType="module"
  body[0]: VariableDeclaration[0,29] kind="var"
    declarations: VariableDeclarator[4,28]
      id: Identifier[4,5] name="v"
      init: UnaryExpression[8,28] prefix operator="!"
        argument: UnaryExpression[9,28] prefix operator="!"
          argument: LogicalExpression[11,27] operator="||"
            left: BinaryExpression[11,17] operator="=="
              left: Identifier[11,12] name="a"
              right: Identifier[16,17] name="b"
            right: BinaryExpression[21,27] operator="=="
              left: Identifier[21,22] name="c"
              right: Identifier[26,27] name="d"
  body[1]: VariableDeclaration[30,70] kind="var"
    declarations: VariableDeclarator[34,69]
      id: Identifier[34,35] name="w"
      init: UnaryExpression[38,69] prefix operator="!"
        argument: UnaryExpression[39,69] prefix operator="!"
          argument: LogicalExpression[41,68] operator="&&"
            left: BinaryExpression[41,47] operator="=="
              left: Identifier[41,42] name="a"
              right: Identifier[46,47] name="b"
            right: LogicalExpression[52,67] operator="||"
              left: BinaryExpression[52,57] operator="<"
                left: Identifier[52,53] name="c"
                right: Identifier[56,57] name="d"
              right: BinaryExpression[61,67] operator="in"
                left: Identifier[61,62] name="e"
                right: Identifier[66,67] name="f"
  body[2]: VariableDeclaration[71,104] kind="var"
    declarations: VariableDeclarator[75,103]
      id: Identifier[75,76] name="x"
      init: UnaryExpression[79,103] prefix operator="!"
        argument: UnaryExpression[80,103] prefix operator="!"
          argument: ConditionalExpression[82,102]
            test: BinaryExpression[82,88] operator="=="
              left: Identifier[82,83] name="a"
              right: Identifier[87,88] name="b"
            consequent: BinaryExpression[91,97] operator="=="
              left: Identifier[91,92] name="c"
              right: Identifier[96,97] name="d"
            alternate: UnaryExpression[100,102] prefix operator="!"
              argument: Identifier[101,102] name="e"
  body[3]: VariableDeclaration[105,129] kind="var"
    declarations: VariableDeclarator[109,128]
      id: Identifier[109,110] name="y"
      init: UnaryExpression[113,128] prefix operator="!"
        argument: UnaryExpression[114,128] prefix operator="!"
          argument: LogicalExpression[116,127] operator="||"
            left: BinaryExpression[116,122] operator="=="
              left: Identifier[116,117] name="a"
              right: Identifier[121,122] name="b"
            right: Identifier[126,127] name="c"
  body[4]: VariableDeclaration[130,167] kind="var"
    declarations: VariableDeclarator[134,166]
      id: Identifier[134,135] name="z"
      init: ArrayExpression[138,166]
        elements: UnaryExpression[139,165] prefix operator="!"
          argument: UnaryExpression[140,165] prefix operator="!"
            argument: LogicalExpression[142,164] operator="||"
              left: BinaryExpression[142,154] operator="=="
                left: CallExpression[142,149]
                  callee: Identifier[142,143] name="g"
                  arguments[0]: Identifier[144,145] name="a"
                  arguments[1]: Identifier[147,148] name="b"
                right: Identifier[153,154] name="b"
              right: BinaryExpression[158,164] operator="=="
                left: Identifier[158,159] name="c"
                right: Identifier[163,164] name="d"
  body[5]: VariableDeclaration[168,202] kind="var"
    declarations: VariableDeclarator[172,201]
      id: Identifier[172,173] name="u"
      init: LogicalExpression[176,201] operator="&&"
        left: Identifier[176,177] name="p"
        right: UnaryExpression[181,201] prefix operator="!"
          argument: UnaryExpression[182,201] prefix operator="!"
            argument: LogicalExpression[184,200] operator="||"
              left: BinaryExpression[184,190] operator="=="
                left: Identifier[184,185] name="a"
                right: Identifier[189,190] name="b"
              right: BinaryExpression[194,200] operator="=="
                left: Identifier[194,195] name="c"
                right: Identifier[199,200] name="d"
  body[6]: VariableDeclaration[203,237] kind="var"
    declarations: VariableDeclarator[207,236]
      id: Identifier[207,208] name="t"
      init: CallExpression[211,236]
        callee: Identifier[211,218] name="Boolean"
        arguments: LogicalExpression[219,235] operator="||"
          left: BinaryExpression[219,225] operator="=="
            left: Identifier[219,220] name="a"
            right: Identifier[224,225] name="b"
          right: BinaryExpression[229,235] operator="=="
            left: Identifier[229,230] name="c"
            right: Identifier[234,235] name="d"
  body[7]: VariableDeclaration[238,271] kind="var"
    declarations: VariableDeclarator[242,270]
      id: Identifier[242,243] name="s"
      init: BinaryExpression[246,270] operator="+"
        left: UnaryExpression[246,266] prefix operator="!"
          argument: UnaryExpression[247,266] prefix operator="!"
            argument: LogicalExpression[249,265] operator="||"
              left: BinaryExpression[249,255] operator="=="
                left: Identifier[249,250] name="a"
                right: Identifier[254,255] name="b"
              right: BinaryExpression[259,265] operator="=="
                left: Identifier[259,260] name="c"
                right: Identifier[264,265] name="d"
        right: Literal[269,270] value=1 raw="1"
  body[8]: ExpressionStatement[272,308]
    expression: CallExpression[272,307]
      callee: MemberExpression[272,283]
        object: Identifier[272,279] name="console"
        property: Identifier[280,283] name="log"
      arguments[0]: Identifier[284,285] name="v"
      arguments[1]: Identifier[287,288] name="w"
      arguments[2]: Identifier[290,291] name="x"
      arguments[3]: Identifier[293,294] name="y"
      arguments[4]: Identifier[296,297] name="z"
      arguments[5]: Identifier[299,300] name="u"
      arguments[6]: Identifier[302,303] name="t"
      arguments[7]: Identifier[305,306] name="s"
```

## prints {"mode":"beautify"}: code

```
var v = !!(a == b || c == d);
var w = !!(a == b && (c < d || e in f));
var x = !!(a == b ? c == d : !e);
var y = !!(a == b || c);
var z = [!!(g(a, b) == b || c == d)];
var u = p && !!(a == b || c == d);
var t = Boolean(a == b || c == d);
var s = !!(a == b || c == d) + 1;
console.log(v, w, x, y, z, u, t, s);
```

## prints {"mode":"minify"}: code

```
var v=!!(a==b||c==d);var w=!!(a==b&&(c<d||e in f));var x=!!(a==b?c==d:!e);var y=!!(a==b||c);var z=[!!(g(a,b)==b||c==d)];var u=p&&!!(a==b||c==d);var t=Boolean(a==b||c==d);var s=!!(a==b||c==d)+1;console.log(v,w,x,y,z,u,t,s);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
var v=a==b||c==d,w=a==b&&(c<d||e in f),x=a==b?c==d:!e,y=!!(a==b||c),z=[!!(g(a,b)==b||c==d)],u=p&&!!(a==b||c==d),t=a==b||c==d,s=!!(a==b||c==d)+1;console.log(v,w,x,y,z,u,t,s);
```

## prints {"mode":"copy"}: code

```
var v = !!(a == b || c == d);
var w = !!(a == b && (c < d || e in f));
var x = !!(a == b ? c == d : !e);
var y = !!(a == b || c);
var z = [!!(g(a, b) == b || c == d)];
var u = p && !!(a == b || c == d);
var t = Boolean(a == b || c == d);
var s = !!(a == b || c == d) + 1;
console.log(v, w, x, y, z, u, t, s);

```
