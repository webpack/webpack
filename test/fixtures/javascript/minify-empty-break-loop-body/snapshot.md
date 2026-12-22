## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] )[18,19] {[20,21] while[26,31] ([32,33] name[33,34] ++/--[34,36] </>/<=/>=[37,38] num[39,40] )[40,41] {[42,43] debugger[52,60] ;[60,61] if[70,72] ([73,74] name[74,75] ==/!=/===/!==[76,79] num[80,81] )[81,82] {[83,84] if[85,87] ([88,89] true[89,93] )[93,94] break[95,100] ;[100,101] name[102,109] .[109,110] name[110,113] ([113,114] string[114,127|115,126]="unreachable" )[127,128] ;[128,129] }[130,131] }[136,137] return[142,148] name[149,150] ;[150,151] }[152,153] function[154,162] name[163,170] ([170,171] name[171,172] )[172,173] {[174,175] name[180,185] :[185,186] for[187,190] ([191,192] ;[192,193] ;[193,194] )[194,195] {[196,197] name[206,213] .[213,214] name[214,217] ([217,218] string[218,225|219,224]="visit" ,[225,226] name[227,228] )[228,229] ;[229,230] if[239,241] ([242,243] ++/--[243,245] name[245,246] ==/!=/===/!==[247,250] num[251,252] )[252,253] break[254,259] name[260,265] ;[265,266] }[271,272] return[277,283] name[284,285] ;[285,286] }[287,288] name[289,296] .[296,297] name[297,300] ([300,301] name[301,308] ([308,309] num[309,310] )[310,311] ,[311,312] name[313,320] ([320,321] num[321,322] )[322,323] )[323,324] ;[324,325] end=326
```

## parses: tree

```
Program[0,326] sourceType="module"
  body[0]: FunctionDeclaration[0,153]
    id: Identifier[9,16] name="guarded"
    params: Identifier[17,18] name="n"
    body: BlockStatement[20,153]
      body[0]: WhileStatement[26,137]
        test: BinaryExpression[33,40] operator="<"
          left: UpdateExpression[33,36] operator="++"
            argument: Identifier[33,34] name="n"
          right: Literal[39,40] value=4 raw="4"
        body: BlockStatement[42,137]
          body[0]: DebuggerStatement[52,61]
          body[1]: IfStatement[70,131]
            test: BinaryExpression[74,81] operator="==="
              left: Identifier[74,75] name="n"
              right: Literal[80,81] value=2 raw="2"
            consequent: BlockStatement[83,131]
              body[0]: IfStatement[85,101]
                test: Literal[89,93] value=true raw="true"
                consequent: BreakStatement[95,101]
              body[1]: ExpressionStatement[102,129]
                expression: CallExpression[102,128]
                  callee: MemberExpression[102,113]
                    object: Identifier[102,109] name="console"
                    property: Identifier[110,113] name="log"
                  arguments: Literal[114,127] value="unreachable" raw="\"unreachable\""
      body[1]: ReturnStatement[142,151]
        argument: Identifier[149,150] name="n"
  body[1]: FunctionDeclaration[154,288]
    id: Identifier[163,170] name="leading"
    params: Identifier[171,172] name="n"
    body: BlockStatement[174,288]
      body[0]: LabeledStatement[180,272]
        label: Identifier[180,185] name="outer"
        body: ForStatement[187,272]
          body: BlockStatement[196,272]
            body[0]: ExpressionStatement[206,230]
              expression: CallExpression[206,229]
                callee: MemberExpression[206,217]
                  object: Identifier[206,213] name="console"
                  property: Identifier[214,217] name="log"
                arguments[0]: Literal[218,225] value="visit" raw="\"visit\""
                arguments[1]: Identifier[227,228] name="n"
            body[1]: IfStatement[239,266]
              test: BinaryExpression[243,252] operator="==="
                left: UpdateExpression[243,246] prefix operator="++"
                  argument: Identifier[245,246] name="n"
                right: Literal[251,252] value=3 raw="3"
              consequent: BreakStatement[254,266]
                label: Identifier[260,265] name="outer"
      body[1]: ReturnStatement[277,286]
        argument: Identifier[284,285] name="n"
  body[2]: ExpressionStatement[289,325]
    expression: CallExpression[289,324]
      callee: MemberExpression[289,300]
        object: Identifier[289,296] name="console"
        property: Identifier[297,300] name="log"
      arguments[0]: CallExpression[301,311]
        callee: Identifier[301,308] name="guarded"
        arguments: Literal[309,310] value=0 raw="0"
      arguments[1]: CallExpression[313,323]
        callee: Identifier[313,320] name="leading"
        arguments: Literal[321,322] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function guarded(n) {
  while (n++ < 4) {
    debugger;
    if (n === 2) {
      if (true) break;
      console.log("unreachable");
    }
  }
  return n;
}
function leading(n) {
  outer: for (;;) {
    console.log("visit", n);
    if (++n === 3) break outer;
  }
  return n;
}
console.log(guarded(0), leading(0));
```

## prints {"mode":"minify"}: code

```
function guarded(n){while(n++<4){debugger;if(n===2){if(true)break;console.log("unreachable")}}return n}function leading(n){outer:for(;;){console.log("visit",n);if(++n===3)break outer}return n}console.log(guarded(0),leading(0));
```

## prints {"mode":"minify","ecma":2020,"mangle":false}: code

```
function guarded(n){for(;n++<4&&n!==2;);return n}function leading(n){for(;console.log(`visit`,n),++n!==3;);return n}console.log(guarded(0),leading(0));
```

## prints {"mode":"minify","ecma":2020,"mangle":true}: code

```
function guarded(e){for(;e++<4&&e!==2;);return e}function leading(e){for(;console.log(`visit`,e),++e!==3;);return e}console.log(guarded(0),leading(0));
```

## prints {"mode":"copy"}: code

```
function guarded(n) {
    while (n++ < 4) {
        debugger;
        if (n === 2) { if (true) break; console.log("unreachable"); }
    }
    return n;
}
function leading(n) {
    outer: for (;;) {
        console.log("visit", n);
        if (++n === 3) break outer;
    }
    return n;
}
console.log(guarded(0), leading(0));

```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function guarded(n){for(;n++<4&&n!==2;);return n}function leading(n){for(;console.log(`visit`,n),++n!==3;);return n}console.log(guarded(0),leading(0));
```
