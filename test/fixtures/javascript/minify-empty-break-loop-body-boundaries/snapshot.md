## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] )[17,18] {[19,20] for[25,28] ([29,30] ;[30,31] name[32,33] </>/<=/>=[34,35] num[36,37] ;[37,38] name[39,40] ++/--[40,42] )[42,43] {[44,45] if[54,56] ([57,58] typeof[58,64] name[65,70] ==/!=/===/!==[71,74] string[75,85|76,84]="function" )[85,86] break[87,92] ;[92,93] function[102,110] name[111,116] ([116,117] )[117,118] {[119,120] }[120,121] }[126,127] return[132,138] name[139,140] ;[140,141] }[142,143] function[144,152] name[153,160] ([160,161] )[161,162] {[163,164] name[169,172] name[173,178] =[179,180] num[181,182] ;[182,183] name[188,193] :[193,194] for[195,198] ([199,200] name[200,203] name[204,205] =[206,207] num[208,209] ;[209,210] name[211,212] </>/<=/>=[213,214] num[215,216] ;[216,217] name[218,219] ++/--[219,221] )[221,222] {[223,224] for[233,236] ([237,238] ;[238,239] ;[239,240] )[240,241] {[242,243] name[256,263] .[263,264] name[264,267] ([267,268] string[268,276|269,275]="target" ,[276,277] name[278,279] )[279,280] ;[280,281] if[294,296] ([297,298] ++/--[298,300] name[300,305] ==/!=/===/!==[306,309] num[310,311] )[311,312] break[313,318] name[319,324] ;[324,325] break[338,343] ;[343,344] }[353,354] }[359,360] return[365,371] name[372,377] ;[377,378] }[379,380] name[381,388] .[388,389] name[389,392] ([392,393] name[393,399] ([399,400] num[400,401] )[401,402] ,[402,403] name[404,411] ([411,412] )[412,413] )[413,414] ;[414,415] end=416
```

## parses: tree

```
Program[0,416] sourceType="module"
  body[0]: FunctionDeclaration[0,143]
    id: Identifier[9,15] name="scoped"
    params: Identifier[16,17] name="n"
    body: BlockStatement[19,143]
      body[0]: ForStatement[25,127]
        test: BinaryExpression[32,37] operator="<"
          left: Identifier[32,33] name="n"
          right: Literal[36,37] value=3 raw="3"
        update: UpdateExpression[39,42] operator="++"
          argument: Identifier[39,40] name="n"
        body: BlockStatement[44,127]
          body[0]: IfStatement[54,93]
            test: BinaryExpression[58,85] operator="==="
              left: UnaryExpression[58,70] prefix operator="typeof"
                argument: Identifier[65,70] name="inner"
              right: Literal[75,85] value="function" raw="\"function\""
            consequent: BreakStatement[87,93]
          body[1]: FunctionDeclaration[102,121]
            id: Identifier[111,116] name="inner"
            body: BlockStatement[119,121]
      body[1]: ReturnStatement[132,141]
        argument: Identifier[139,140] name="n"
  body[1]: FunctionDeclaration[144,380]
    id: Identifier[153,160] name="targets"
    body: BlockStatement[163,380]
      body[0]: VariableDeclaration[169,183] kind="let"
        declarations: VariableDeclarator[173,182]
          id: Identifier[173,178] name="count"
          init: Literal[181,182] value=0 raw="0"
      body[1]: LabeledStatement[188,360]
        label: Identifier[188,193] name="outer"
        body: ForStatement[195,360]
          init: VariableDeclaration[200,209] kind="let"
            declarations: VariableDeclarator[204,209]
              id: Identifier[204,205] name="n"
              init: Literal[208,209] value=0 raw="0"
          test: BinaryExpression[211,216] operator="<"
            left: Identifier[211,212] name="n"
            right: Literal[215,216] value=3 raw="3"
          update: UpdateExpression[218,221] operator="++"
            argument: Identifier[218,219] name="n"
          body: BlockStatement[223,360]
            body: ForStatement[233,354]
              body: BlockStatement[242,354]
                body[0]: ExpressionStatement[256,281]
                  expression: CallExpression[256,280]
                    callee: MemberExpression[256,267]
                      object: Identifier[256,263] name="console"
                      property: Identifier[264,267] name="log"
                    arguments[0]: Literal[268,276] value="target" raw="\"target\""
                    arguments[1]: Identifier[278,279] name="n"
                body[1]: IfStatement[294,325]
                  test: BinaryExpression[298,311] operator="==="
                    left: UpdateExpression[298,305] prefix operator="++"
                      argument: Identifier[300,305] name="count"
                    right: Literal[310,311] value=2 raw="2"
                  consequent: BreakStatement[313,325]
                    label: Identifier[319,324] name="outer"
                body[2]: BreakStatement[338,344]
      body[2]: ReturnStatement[365,378]
        argument: Identifier[372,377] name="count"
  body[2]: ExpressionStatement[381,415]
    expression: CallExpression[381,414]
      callee: MemberExpression[381,392]
        object: Identifier[381,388] name="console"
        property: Identifier[389,392] name="log"
      arguments[0]: CallExpression[393,402]
        callee: Identifier[393,399] name="scoped"
        arguments: Literal[400,401] value=0 raw="0"
      arguments[1]: CallExpression[404,413]
        callee: Identifier[404,411] name="targets"
```

## prints {"mode":"beautify"}: code

```
function scoped(n) {
  for (;n < 3; n++) {
    if (typeof inner === "function") break;
    function inner() {}
  }
  return n;
}
function targets() {
  let count = 0;
  outer: for (let n = 0; n < 3; n++) {
    for (;;) {
      console.log("target", n);
      if (++count === 2) break outer;
      break;
    }
  }
  return count;
}
console.log(scoped(0), targets());
```

## prints {"mode":"minify"}: code

```
function scoped(n){for(;n<3;n++){if(typeof inner==="function")break;function inner(){}}return n}function targets(){let count=0;outer:for(let n=0;n<3;n++){for(;;){console.log("target",n);if(++count===2)break outer;break}}return count}console.log(scoped(0),targets());
```

## prints {"mode":"minify","ecma":2020,"mangle":false}: code

```
function scoped(n){return n<3,n}function targets(){let count=0;outer:for(let n=0;n<3;n++)for(;;){console.log(`target`,n);if(++count===2)break outer;break}return count}console.log(scoped(0),targets());
```

## prints {"mode":"minify","ecma":2020,"mangle":true}: code

```
function scoped(o){return o<3,o}function targets(){let o=0;o:for(let e=0;e<3;e++)for(;;){console.log(`target`,e);if(++o===2)break o;break}return o}console.log(scoped(0),targets());
```

## prints {"mode":"copy"}: code

```
function scoped(n) {
    for (; n < 3; n++) {
        if (typeof inner === "function") break;
        function inner() {}
    }
    return n;
}
function targets() {
    let count = 0;
    outer: for (let n = 0; n < 3; n++) {
        for (;;) {
            console.log("target", n);
            if (++count === 2) break outer;
            break;
        }
    }
    return count;
}
console.log(scoped(0), targets());

```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function scoped(n){return n<3,n}function targets(){let count=0;outer:for(let n=0;n<3;n++)for(;;){console.log(`target`,n);if(++count===2)break outer;break}return count}console.log(scoped(0),targets());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"closedFormalData"}}: code

```
console.log(0,function(){let n=0;n:for(let o=0;o<3;o++)for(;;){console.log("target",o);if(++n===2)break n;break}return n}());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"closedFormalData"}}: check

```
{"profiles":52,"actualScript":6,"actualModule":46,"recovered":true}
```
