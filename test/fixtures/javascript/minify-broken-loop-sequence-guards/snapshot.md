## tokenizes: tokens

```
name[0,10] .[10,11] name[11,12] =[13,14] function[15,23] ([24,25] )[25,26] {[27,28] name[29,36] .[36,37] name[37,40] ([40,41] string[41,44|42,43]="c" )[44,45] ;[45,46] return[47,53] true[54,58] ;[58,59] }[60,61] ;[61,62] name[63,73] .[73,74] name[74,75] =[76,77] function[78,86] ([87,88] )[88,89] {[90,91] name[92,99] .[99,100] name[100,103] ([103,104] string[104,107|105,106]="d" )[107,108] ;[108,109] return[110,116] true[117,121] ;[121,122] }[123,124] ;[124,125] for[126,129] ([130,131] name[131,132] ([132,133] )[133,134] ;[134,135] name[136,137] ([137,138] )[138,139] ;[139,140] )[140,141] break[142,147] ;[147,148] if[149,151] ([152,153] name[153,154] ([154,155] )[155,156] )[156,157] for[158,161] ([162,163] name[163,164] ([164,165] )[165,166] ;[166,167] name[168,169] ([169,170] )[170,171] ;[171,172] )[172,173] break[174,179] ;[179,180] name[181,185] :[185,186] for[187,190] ([191,192] name[192,193] ([193,194] )[194,195] ;[195,196] name[197,198] ([198,199] )[199,200] ;[200,201] )[201,202] break[203,208] name[209,213] ;[213,214] for[215,218] ([219,220] name[220,221] ([221,222] )[222,223] ;[223,224] function[225,233] ([234,235] )[235,236] {[237,238] name[239,246] .[246,247] name[247,250] ([250,251] string[251,257|252,256]="test" )[257,258] ;[258,259] return[260,266] true[267,271] ;[271,272] }[273,274] ([274,275] )[275,276] ;[276,277] )[277,278] break[279,284] ;[284,285] end=286
```

## parses: tree

```
Program[0,286] sourceType="module"
  body[0]: ExpressionStatement[0,62]
    expression: AssignmentExpression[0,61] operator="="
      left: MemberExpression[0,12]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,12] name="c"
      right: FunctionExpression[15,61]
        body: BlockStatement[27,61]
          body[0]: ExpressionStatement[29,46]
            expression: CallExpression[29,45]
              callee: MemberExpression[29,40]
                object: Identifier[29,36] name="console"
                property: Identifier[37,40] name="log"
              arguments: Literal[41,44] value="c" raw="\"c\""
          body[1]: ReturnStatement[47,59]
            argument: Literal[54,58] value=true raw="true"
  body[1]: ExpressionStatement[63,125]
    expression: AssignmentExpression[63,124] operator="="
      left: MemberExpression[63,75]
        object: Identifier[63,73] name="globalThis"
        property: Identifier[74,75] name="d"
      right: FunctionExpression[78,124]
        body: BlockStatement[90,124]
          body[0]: ExpressionStatement[92,109]
            expression: CallExpression[92,108]
              callee: MemberExpression[92,103]
                object: Identifier[92,99] name="console"
                property: Identifier[100,103] name="log"
              arguments: Literal[104,107] value="d" raw="\"d\""
          body[1]: ReturnStatement[110,122]
            argument: Literal[117,121] value=true raw="true"
  body[2]: ForStatement[126,148]
    init: CallExpression[131,134]
      callee: Identifier[131,132] name="c"
    test: CallExpression[136,139]
      callee: Identifier[136,137] name="d"
    body: BreakStatement[142,148]
  body[3]: IfStatement[149,180]
    test: CallExpression[153,156]
      callee: Identifier[153,154] name="c"
    consequent: ForStatement[158,180]
      init: CallExpression[163,166]
        callee: Identifier[163,164] name="d"
      test: CallExpression[168,171]
        callee: Identifier[168,169] name="c"
      body: BreakStatement[174,180]
  body[4]: LabeledStatement[181,214]
    label: Identifier[181,185] name="done"
    body: ForStatement[187,214]
      init: CallExpression[192,195]
        callee: Identifier[192,193] name="d"
      test: CallExpression[197,200]
        callee: Identifier[197,198] name="c"
      body: BreakStatement[203,214]
        label: Identifier[209,213] name="done"
  body[5]: ForStatement[215,285]
    init: CallExpression[220,223]
      callee: Identifier[220,221] name="c"
    test: CallExpression[225,276]
      callee: FunctionExpression[225,274]
        body: BlockStatement[237,274]
          body[0]: ExpressionStatement[239,259]
            expression: CallExpression[239,258]
              callee: MemberExpression[239,250]
                object: Identifier[239,246] name="console"
                property: Identifier[247,250] name="log"
              arguments: Literal[251,257] value="test" raw="\"test\""
          body[1]: ReturnStatement[260,272]
            argument: Literal[267,271] value=true raw="true"
    body: BreakStatement[279,285]
```

## prints {"mode":"beautify"}: code

```
globalThis.c = function () {
  console.log("c");
  return true;
};
globalThis.d = function () {
  console.log("d");
  return true;
};
for (c(); d();) break;
if (c()) for (d(); c();) break;
done: for (d(); c();) break done;
for (
  c(); function () {
    console.log("test");
    return true;
  }();
) break;
```

## prints {"mode":"minify"}: code

```
globalThis.c=function(){console.log("c");return true};globalThis.d=function(){console.log("d");return true};for(c();d();)break;if(c())for(d();c();)break;done:for(d();c();)break done;for(c();function(){console.log("test");return true}();)break;
```

## prints {"mode":"minify","compress":{"defaults":false,"loops":true,"dead_code":true},"mangle":false}: code

```
globalThis.c=function(){console.log("c");return!0};globalThis.d=function(){console.log("d");return!0};c();d();if(c())d(),c();d();c();c();console.log("test");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(globalThis.c=function(){return console.log("c"),!0},globalThis.d=function(){return console.log("d"),!0},c(),d(),c())d(),c();d(),c(),c(),console.log("test");
```

## prints {"mode":"copy"}: code

```
globalThis.c = function () { console.log("c"); return true; };
globalThis.d = function () { console.log("d"); return true; };
for (c(); d();) break;
if (c()) for (d(); c();) break;
done: for (d(); c();) break done;
for (c(); function () { console.log("test"); return true; }();) break;

```
