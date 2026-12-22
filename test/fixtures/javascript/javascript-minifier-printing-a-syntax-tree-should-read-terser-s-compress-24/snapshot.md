## tokenizes: tokens

```
name[0,7] .[7,8] name[8,9] .[9,10] name[10,11] .[11,12] name[12,13] ([13,14] name[14,21] ,[21,22] name[23,32] )[32,33] ;[33,34] name[35,42] ?.[42,44] name[44,45] .[45,46] name[46,47] ?.[47,49] name[49,50] ([50,51] name[51,52] ([52,53] )[53,54] )[54,55] ;[55,56] name[57,64] ?.[64,66] name[66,69] ([69,70] name[70,71] ([71,72] )[72,73] )[73,74] ;[74,75] name[76,77] =[78,79] name[80,87] .[87,88] name[88,91] .[91,92] name[92,96] ([96,97] name[97,104] )[104,105] ;[105,106] name[107,114] .[114,115] name[115,116] .[116,117] name[117,118] .[118,119] name[119,123] ([123,124] name[124,125] ([125,126] )[126,127] )[127,128] ;[128,129] name[130,137] [[137,138] string[138,141|139,140]="a" ][141,142] .[142,143] name[143,144] .[144,145] name[145,146] ([146,147] )[147,148] ;[148,149] name[150,151] =[152,153] name[154,161] .[161,162] name[162,163] .[163,164] name[164,165] .[165,166] name[166,167] ([167,168] )[168,169] ;[169,170] name[171,178] .[178,179] name[179,182] .[182,183] name[183,187] ([187,188] name[188,195] )[195,196] ;[196,197] name[198,205] .[205,206] name[206,207] [[207,208] string[208,211|209,210]="b" ][211,212] .[212,213] name[213,214] ([214,215] name[215,216] ([216,217] )[217,218] )[218,219] ;[219,220] end=221
```

## parses: tree

```
Program[0,221] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: MemberExpression[0,13]
        object: MemberExpression[0,11]
          object: MemberExpression[0,9]
            object: Identifier[0,7] name="console"
            property: Identifier[8,9] name="a"
          property: Identifier[10,11] name="b"
        property: Identifier[12,13] name="c"
      arguments[0]: Identifier[14,21] name="console"
      arguments[1]: Identifier[23,32] name="arguments"
  body[1]: ExpressionStatement[35,56]
    expression: ChainExpression[35,55]
      expression: CallExpression[35,55]
        callee: MemberExpression[35,50] optional
          object: MemberExpression[35,47]
            object: MemberExpression[35,45] optional
              object: Identifier[35,42] name="console"
              property: Identifier[44,45] name="a"
            property: Identifier[46,47] name="b"
          property: Identifier[49,50] name="c"
        arguments: CallExpression[51,54]
          callee: Identifier[51,52] name="f"
  body[2]: ExpressionStatement[57,75]
    expression: ChainExpression[57,74]
      expression: CallExpression[57,74]
        callee: MemberExpression[57,69] optional
          object: Identifier[57,64] name="console"
          property: Identifier[66,69] name="log"
        arguments: CallExpression[70,73]
          callee: Identifier[70,71] name="g"
  body[3]: ExpressionStatement[76,106]
    expression: AssignmentExpression[76,105] operator="="
      left: Identifier[76,77] name="x"
      right: CallExpression[80,105]
        callee: MemberExpression[80,96]
          object: MemberExpression[80,91]
            object: Identifier[80,87] name="console"
            property: Identifier[88,91] name="log"
          property: Identifier[92,96] name="bind"
        arguments: Identifier[97,104] name="console"
  body[4]: ExpressionStatement[107,129]
    expression: CallExpression[107,128]
      callee: MemberExpression[107,123]
        object: MemberExpression[107,118]
          object: MemberExpression[107,116]
            object: Identifier[107,114] name="console"
            property: Identifier[115,116] name="a"
          property: Identifier[117,118] name="b"
        property: Identifier[119,123] name="call"
      arguments: CallExpression[124,127]
        callee: Identifier[124,125] name="h"
  body[5]: ExpressionStatement[130,149]
    expression: CallExpression[130,148]
      callee: MemberExpression[130,146]
        object: MemberExpression[130,144]
          object: MemberExpression[130,142] computed
            object: Identifier[130,137] name="console"
            property: Literal[138,141] value="a" raw="\"a\""
          property: Identifier[143,144] name="b"
        property: Identifier[145,146] name="c"
  body[6]: ExpressionStatement[150,170]
    expression: AssignmentExpression[150,169] operator="="
      left: Identifier[150,151] name="y"
      right: CallExpression[154,169]
        callee: MemberExpression[154,167]
          object: MemberExpression[154,165]
            object: MemberExpression[154,163]
              object: Identifier[154,161] name="console"
              property: Identifier[162,163] name="a"
            property: Identifier[164,165] name="b"
          property: Identifier[166,167] name="c"
  body[7]: ExpressionStatement[171,197]
    expression: CallExpression[171,196]
      callee: MemberExpression[171,187]
        object: MemberExpression[171,182]
          object: Identifier[171,178] name="console"
          property: Identifier[179,182] name="log"
        property: Identifier[183,187] name="bind"
      arguments: Identifier[188,195] name="console"
  body[8]: ExpressionStatement[198,220]
    expression: CallExpression[198,219]
      callee: MemberExpression[198,214]
        object: MemberExpression[198,212] computed
          object: MemberExpression[198,207]
            object: Identifier[198,205] name="console"
            property: Identifier[206,207] name="a"
          property: Literal[208,211] value="b" raw="\"b\""
        property: Identifier[213,214] name="c"
      arguments: CallExpression[215,218]
        callee: Identifier[215,216] name="k"
```

## prints {"mode":"beautify"}: code

```
console.a.b.c(console, arguments);
console?.a.b?.c(f());
console?.log(g());
x = console.log.bind(console);
console.a.b.call(h());
console["a"].b.c();
y = console.a.b.c();
console.log.bind(console);
console.a["b"].c(k());
```

## prints {"mode":"minify"}: code

```
console.a.b.c(console,arguments);console?.a.b?.c(f());console?.log(g());x=console.log.bind(console);console.a.b.call(h());console["a"].b.c();y=console.a.b.c();console.log.bind(console);console.a["b"].c(k());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.a.b.c(console,arguments),console?.a.b?.c(f()),console?.log(g()),x=console.log.bind(console),console.a.b.call(h()),console.a.b.c(),y=console.a.b.c(),console.log.bind(console),console.a.b.c(k());
```

## prints {"mode":"minify","compress":{"keep_infinity":true},"mangle":false}: code

```
console.a.b.c(console,arguments),console?.a.b?.c(f()),console?.log(g()),x=console.log.bind(console),console.a.b.call(h()),console.a.b.c(),y=console.a.b.c(),console.log.bind(console),console.a.b.c(k());
```

## prints {"mode":"copy"}: code

```
console.a.b.c(console, arguments);
console?.a.b?.c(f());
console?.log(g());
x = console.log.bind(console);
console.a.b.call(h());
console["a"].b.c();
y = console.a.b.c();
console.log.bind(console);
console.a["b"].c(k());

```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":false}: code

```
x=console.log.bind(console),console.a.b.c(),y=void 0,console.log.bind(console);
```
