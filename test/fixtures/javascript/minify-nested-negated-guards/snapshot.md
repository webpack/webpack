## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,28] ,[28,29] name[30,35] ,[35,36] name[37,43] )[43,44] {[45,46] if[48,50] ([51,52] !/~[52,53] name[53,58] ([58,59] )[59,60] )[60,61] if[62,64] ([65,66] !/~[66,67] name[67,73] ([73,74] )[74,75] )[75,76] if[77,79] ([80,81] !/~[81,82] name[82,87] ([87,88] )[88,89] )[89,90] name[91,97] ([97,98] )[98,99] ;[99,100] }[101,102] for[103,106] ([107,108] name[108,111] name[112,116] =[117,118] num[119,120] ;[120,121] name[122,126] </>/<=/>=[127,128] num[129,130] ;[130,131] name[132,136] ++/--[136,138] )[138,139] {[140,141] const[143,148] name[149,153] =[154,155] name[156,159] =>[160,162] ([163,164] )[164,165] =>[166,168] ([169,170] name[170,177] .[177,178] name[178,181] ([181,182] name[182,185] )[185,186] ,[186,187] name[188,192] &[193,194] name[195,198] )[198,199] ;[199,200] name[202,207] ([207,208] name[208,212] ([212,213] num[213,214] )[214,215] ,[215,216] name[217,221] ([221,222] num[222,223] )[223,224] ,[224,225] name[226,230] ([230,231] num[231,232] )[232,233] ,[233,234] ([235,236] )[236,237] =>[238,240] name[241,248] .[248,249] name[249,252] ([252,253] string[253,261|254,260]="effect" )[261,262] )[262,263] ;[263,264] }[265,266] end=267
```

## parses: tree

```
Program[0,267] sourceType="module"
  body[0]: FunctionDeclaration[0,102]
    id: Identifier[9,14] name="visit"
    params[0]: Identifier[15,20] name="first"
    params[1]: Identifier[22,28] name="second"
    params[2]: Identifier[30,35] name="third"
    params[3]: Identifier[37,43] name="effect"
    body: BlockStatement[45,102]
      body: IfStatement[48,100]
        test: UnaryExpression[52,60] prefix operator="!"
          argument: CallExpression[53,60]
            callee: Identifier[53,58] name="first"
        consequent: IfStatement[62,100]
          test: UnaryExpression[66,75] prefix operator="!"
            argument: CallExpression[67,75]
              callee: Identifier[67,73] name="second"
          consequent: IfStatement[77,100]
            test: UnaryExpression[81,89] prefix operator="!"
              argument: CallExpression[82,89]
                callee: Identifier[82,87] name="third"
            consequent: ExpressionStatement[91,100]
              expression: CallExpression[91,99]
                callee: Identifier[91,97] name="effect"
  body[1]: ForStatement[103,266]
    init: VariableDeclaration[108,120] kind="let"
      declarations: VariableDeclarator[112,120]
        id: Identifier[112,116] name="mask"
        init: Literal[119,120] value=0 raw="0"
    test: BinaryExpression[122,130] operator="<"
      left: Identifier[122,126] name="mask"
      right: Literal[129,130] value=8 raw="8"
    update: UpdateExpression[132,138] operator="++"
      argument: Identifier[132,136] name="mask"
    body: BlockStatement[140,266]
      body[0]: VariableDeclaration[143,200] kind="const"
        declarations: VariableDeclarator[149,199]
          id: Identifier[149,153] name="read"
          init: ArrowFunctionExpression[156,199] expression
            params: Identifier[156,159] name="bit"
            body: ArrowFunctionExpression[163,199] expression
              body: SequenceExpression[170,198]
                expressions[0]: CallExpression[170,186]
                  callee: MemberExpression[170,181]
                    object: Identifier[170,177] name="console"
                    property: Identifier[178,181] name="log"
                  arguments: Identifier[182,185] name="bit"
                expressions[1]: BinaryExpression[188,198] operator="&"
                  left: Identifier[188,192] name="mask"
                  right: Identifier[195,198] name="bit"
      body[1]: ExpressionStatement[202,264]
        expression: CallExpression[202,263]
          callee: Identifier[202,207] name="visit"
          arguments[0]: CallExpression[208,215]
            callee: Identifier[208,212] name="read"
            arguments: Literal[213,214] value=1 raw="1"
          arguments[1]: CallExpression[217,224]
            callee: Identifier[217,221] name="read"
            arguments: Literal[222,223] value=2 raw="2"
          arguments[2]: CallExpression[226,233]
            callee: Identifier[226,230] name="read"
            arguments: Literal[231,232] value=4 raw="4"
          arguments[3]: ArrowFunctionExpression[235,262] expression
            body: CallExpression[241,262]
              callee: MemberExpression[241,252]
                object: Identifier[241,248] name="console"
                property: Identifier[249,252] name="log"
              arguments: Literal[253,261] value="effect" raw="\"effect\""
```

## prints {"mode":"beautify"}: code

```
function visit(first, second, third, effect) {
  if (!first()) if (!second()) if (!third()) effect();
}
for (let mask = 0; mask < 8; mask++) {
  const read = (bit) => () => (console.log(bit), mask & bit);
  visit(read(1), read(2), read(4), () => console.log("effect"));
}
```

## prints {"mode":"minify"}: code

```
function visit(first,second,third,effect){if(!first())if(!second())if(!third())effect()}for(let mask=0;mask<8;mask++){const read=bit=>()=>(console.log(bit),mask&bit);visit(read(1),read(2),read(4),()=>console.log("effect"))}
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function visit(first,second,third,effect){first()||second()||third()||effect()}for(let mask=0;mask<8;mask++){let read=bit=>()=>(console.log(bit),mask&bit);visit(read(1),read(2),read(4),()=>console.log("effect"))}
```

## prints {"mode":"copy"}: code

```
function visit(first, second, third, effect) {
	if (!first()) if (!second()) if (!third()) effect();
}
for (let mask = 0; mask < 8; mask++) {
	const read = bit => () => (console.log(bit), mask & bit);
	visit(read(1), read(2), read(4), () => console.log("effect"));
}

```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
function visit(first,second,third,effect){first()||second()||third()||effect()}for(let mask=0;mask<8;mask++){let read=bit=>()=>(console.log(bit),mask&bit);visit(read(1),read(2),read(4),()=>console.log("effect"))}
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 visit( <- 1:9 visit
1:15 first, <- 1:15 first
1:21 second, <- 1:22 second
1:28 third, <- 1:30 third
1:34 effect){ <- 1:37 effect
1:42 first() <- 2:6 first
1:49 || <- 2:15
1:51 second() <- 2:20 second
1:59 || <- 2:30
1:61 third()|| <- 2:35 third
1:70 effect()} <- 2:44 effect
1:79 for( <- 4:0
1:83 let  <- 4:5
1:87 mask= <- 4:9 mask
1:92 0; <- 4:16
1:94 mask< <- 4:19 mask
1:99 8; <- 4:26
1:101 mask++) <- 4:29 mask
1:108 { <- 4:37
1:109 let  <- 5:1
1:113 read= <- 5:7 read
1:118 bit=> <- 5:14 bit
1:123 ()=> <- 5:21
1:127 ( <- 5:28
1:128 console.log( <- 5:28 console
1:140 bit), <- 5:40 bit
1:145 mask& <- 5:46 mask
1:150 bit); <- 5:53 bit
1:155 visit( <- 6:1 visit
1:161 read( <- 6:7 read
1:166 1), <- 6:12
1:169 read( <- 6:16 read
1:174 2), <- 6:21
1:177 read( <- 6:25 read
1:182 4), <- 6:30
1:185 ()=> <- 6:34
1:189 console.log( <- 6:40 console
1:201 "effect"))} <- 6:52
```
