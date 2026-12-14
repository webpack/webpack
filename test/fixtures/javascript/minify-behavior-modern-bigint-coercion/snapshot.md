## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] const[19,24] name[25,30] =[31,32] {[33,34] [[35,36] name[36,42] .[42,43] name[43,54] ][54,55] ([55,56] name[56,60] )[60,61] {[62,63] name[64,70] .[70,71] name[71,75] ([75,76] name[76,80] )[80,81] ;[81,82] return[83,89] num[90,92]=2n ;[92,93] }[94,95] }[96,97] ;[97,98] name[99,106] .[106,107] name[107,110] ([110,111] name[111,116] +/-[117,118] num[119,121]=3n ,[121,122] name[123,128] </>/<=/>=[129,130] num[131,132] ,[132,133] name[134,139] ==/!=/===/!==[140,142] num[143,144] ,[144,145] num[146,152]=1000n /[153,154] num[155,157]=3n ,[157,158] +/-[159,160] ([160,161] num[161,163]=2n **[164,166] num[167,169]=3n )[169,170] ,[170,171] !/~[172,173] num[173,175]=0n )[175,176] ;[176,177] try[178,181] {[182,183] name[184,191] .[191,192] name[192,195] ([195,196] name[196,201] +/-[202,203] num[204,205] )[205,206] ;[206,207] }[208,209] catch[210,215] ([216,217] name[217,222] )[222,223] {[224,225] name[226,233] .[233,234] name[234,237] ([237,238] name[238,243] .[243,244] name[244,248] )[248,249] ;[249,250] }[251,252] try[253,256] {[257,258] name[259,266] .[266,267] name[267,270] ([270,271] +/-[271,272] name[272,277] )[277,278] ;[278,279] }[280,281] catch[282,287] ([288,289] name[289,294] )[294,295] {[296,297] name[298,305] .[305,306] name[306,309] ([309,310] name[310,315] .[315,316] name[316,320] )[320,321] ;[321,322] }[323,324] const[325,330] name[331,337] =[338,339] {[340,341] [[342,343] name[343,348] ][348,349] :[349,350] num[351,352] }[353,354] ;[354,355] name[356,363] .[363,364] name[364,367] ([367,368] name[368,374] [[374,375] string[375,378|376,377]="2" ][378,379] ,[379,380] name[381,387] .[387,388] name[388,392] ([392,393] string[393,396|394,395]="|" )[396,397] )[397,398] ;[398,399] name[400,407] .[407,408] name[408,411] ([411,412] name[412,418] .[418,419] name[419,421] ([421,422] +/-[422,423] num[423,424] ,[424,425] +/-[426,427] num[427,428] )[428,429] ,[429,430] name[431,437] .[437,438] name[438,440] ([440,441] num[441,442] ,[442,443] +/-[444,445] num[445,446] )[446,447] ,[447,448] num[449,450] /[451,452] +/-[453,454] num[454,455] ,[455,456] num[457,464]=65535 )[464,465] ;[465,466] end=467
```

## parses: tree

```
Program[0,467] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: VariableDeclaration[19,98] kind="const"
    declarations: VariableDeclarator[25,97]
      id: Identifier[25,30] name="value"
      init: ObjectExpression[33,97]
        properties: Property[35,95] computed method kind="init"
          key: MemberExpression[36,54]
            object: Identifier[36,42] name="Symbol"
            property: Identifier[43,54] name="toPrimitive"
          value: FunctionExpression[55,95]
            params: Identifier[56,60] name="hint"
            body: BlockStatement[62,95]
              body[0]: ExpressionStatement[64,82]
                expression: CallExpression[64,81]
                  callee: MemberExpression[64,75]
                    object: Identifier[64,70] name="events"
                    property: Identifier[71,75] name="push"
                  arguments: Identifier[76,80] name="hint"
              body[1]: ReturnStatement[83,93]
                argument: Literal[90,92] value=2n raw="2n"
  body[2]: ExpressionStatement[99,177]
    expression: CallExpression[99,176]
      callee: MemberExpression[99,110]
        object: Identifier[99,106] name="console"
        property: Identifier[107,110] name="log"
      arguments[0]: BinaryExpression[111,121] operator="+"
        left: Identifier[111,116] name="value"
        right: Literal[119,121] value=3n raw="3n"
      arguments[1]: BinaryExpression[123,132] operator="<"
        left: Identifier[123,128] name="value"
        right: Literal[131,132] value=3 raw="3"
      arguments[2]: BinaryExpression[134,144] operator="=="
        left: Identifier[134,139] name="value"
        right: Literal[143,144] value=2 raw="2"
      arguments[3]: BinaryExpression[146,157] operator="/"
        left: Literal[146,152] value=1000n raw="1_000n"
        right: Literal[155,157] value=3n raw="3n"
      arguments[4]: UnaryExpression[159,170] prefix operator="-"
        argument: BinaryExpression[161,169] operator="**"
          left: Literal[161,163] value=2n raw="2n"
          right: Literal[167,169] value=3n raw="3n"
      arguments[5]: UnaryExpression[172,175] prefix operator="~"
        argument: Literal[173,175] value=0n raw="0n"
  body[3]: TryStatement[178,252]
    block: BlockStatement[182,209]
      body: ExpressionStatement[184,207]
        expression: CallExpression[184,206]
          callee: MemberExpression[184,195]
            object: Identifier[184,191] name="console"
            property: Identifier[192,195] name="log"
          arguments: BinaryExpression[196,205] operator="+"
            left: Identifier[196,201] name="value"
            right: Literal[204,205] value=3 raw="3"
    handler: CatchClause[210,252]
      param: Identifier[217,222] name="error"
      body: BlockStatement[224,252]
        body: ExpressionStatement[226,250]
          expression: CallExpression[226,249]
            callee: MemberExpression[226,237]
              object: Identifier[226,233] name="console"
              property: Identifier[234,237] name="log"
            arguments: MemberExpression[238,248]
              object: Identifier[238,243] name="error"
              property: Identifier[244,248] name="name"
  body[4]: TryStatement[253,324]
    block: BlockStatement[257,281]
      body: ExpressionStatement[259,279]
        expression: CallExpression[259,278]
          callee: MemberExpression[259,270]
            object: Identifier[259,266] name="console"
            property: Identifier[267,270] name="log"
          arguments: UnaryExpression[271,277] prefix operator="+"
            argument: Identifier[272,277] name="value"
    handler: CatchClause[282,324]
      param: Identifier[289,294] name="error"
      body: BlockStatement[296,324]
        body: ExpressionStatement[298,322]
          expression: CallExpression[298,321]
            callee: MemberExpression[298,309]
              object: Identifier[298,305] name="console"
              property: Identifier[306,309] name="log"
            arguments: MemberExpression[310,320]
              object: Identifier[310,315] name="error"
              property: Identifier[316,320] name="name"
  body[5]: VariableDeclaration[325,355] kind="const"
    declarations: VariableDeclarator[331,354]
      id: Identifier[331,337] name="object"
      init: ObjectExpression[340,354]
        properties: Property[342,352] computed kind="init"
          key: Identifier[343,348] name="value"
          value: Literal[351,352] value=4 raw="4"
  body[6]: ExpressionStatement[356,399]
    expression: CallExpression[356,398]
      callee: MemberExpression[356,367]
        object: Identifier[356,363] name="console"
        property: Identifier[364,367] name="log"
      arguments[0]: MemberExpression[368,379] computed
        object: Identifier[368,374] name="object"
        property: Literal[375,378] value="2" raw="\"2\""
      arguments[1]: CallExpression[381,397]
        callee: MemberExpression[381,392]
          object: Identifier[381,387] name="events"
          property: Identifier[388,392] name="join"
        arguments: Literal[393,396] value="|" raw="\"|\""
  body[7]: ExpressionStatement[400,466]
    expression: CallExpression[400,465]
      callee: MemberExpression[400,411]
        object: Identifier[400,407] name="console"
        property: Identifier[408,411] name="log"
      arguments[0]: CallExpression[412,429]
        callee: MemberExpression[412,421]
          object: Identifier[412,418] name="Object"
          property: Identifier[419,421] name="is"
        arguments[0]: UnaryExpression[422,424] prefix operator="-"
          argument: Literal[423,424] value=0 raw="0"
        arguments[1]: UnaryExpression[426,428] prefix operator="-"
          argument: Literal[427,428] value=0 raw="0"
      arguments[1]: CallExpression[431,447]
        callee: MemberExpression[431,440]
          object: Identifier[431,437] name="Object"
          property: Identifier[438,440] name="is"
        arguments[0]: Literal[441,442] value=0 raw="0"
        arguments[1]: UnaryExpression[444,446] prefix operator="-"
          argument: Literal[445,446] value=0 raw="0"
      arguments[2]: BinaryExpression[449,455] operator="/"
        left: Literal[449,450] value=1 raw="1"
        right: UnaryExpression[453,455] prefix operator="-"
          argument: Literal[454,455] value=0 raw="0"
      arguments[3]: Literal[457,464] value=65535 raw="0xFF_FF"
```

## prints {"mode":"beautify"}: code

```
const events = [];
const value =
  {
    [Symbol.toPrimitive](hint) {
      events.push(hint);
      return 2n;
    }
  };
console.log(value + 3n, value < 3, value == 2, 1000n / 3n, -(2n ** 3n), ~0n);
try {
  console.log(value + 3);
} catch (error) {
  console.log(error.name);
}
try {
  console.log(+value);
} catch (error) {
  console.log(error.name);
}
const object = { [value]: 4 };
console.log(object["2"], events.join("|"));
console.log(Object.is(-0, -0), Object.is(0, -0), 1 / -0, 65535);
```

## prints {"mode":"minify"}: code

```
const events=[];const value={[Symbol.toPrimitive](hint){events.push(hint);return 2n}};console.log(value+3n,value<3,value==2,1000n/3n,-(2n**3n),~0n);try{console.log(value+3)}catch(error){console.log(error.name)}try{console.log(+value)}catch(error){console.log(error.name)}const object={[value]:4};console.log(object["2"],events.join("|"));console.log(Object.is(-0,-0),Object.is(0,-0),1/-0,65535);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const events=[];const value={[Symbol.toPrimitive](hint){events.push(hint);return 2n}};console.log(value+3n,value<3,value==2,1000n/3n,-(2n**3n),~0n);try{console.log(value+3)}catch(error){console.log(error.name)}try{console.log(+value)}catch(error){console.log(error.name)}const object={[value]:4};console.log(object["2"],events.join("|"));console.log(Object.is(-0,-0),Object.is(0,-0),1/-0,65535);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
const events=[],value={[Symbol.toPrimitive]:hint=>(events.push(hint),2n)};console.log(value+3n,value<3,value==2,333n,-8n,~0n);try{console.log(value+3)}catch(error){console.log(error.name)}try{console.log(+value)}catch(error){console.log(error.name)}const object={[value]:4};console.log(object[2],events.join("|")),console.log(Object.is(-0,-0),Object.is(0,-0),1/-0,65535);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let o=[],e={[Symbol.toPrimitive]:e=>(o.push(e),2n)};console.log(e+3n,e<3,e==2,333n,-8n,~0n);try{console.log(e+3)}catch(o){console.log(o.name)}try{console.log(+e)}catch(o){console.log(o.name)}let n={[e]:4};console.log(n[2],o.join("|")),console.log(Object.is(-0,-0),Object.is(0,-0),1/-0,65535);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
const events=[],value={[Symbol.toPrimitive]:hint=>(events.push(hint),2n)};console.log(value+3n,value<3,value==2,333n,-8n,~0n);try{console.log(value+3)}catch(error){console.log(error.name)}try{console.log(+value)}catch(error){console.log(error.name)}const object={[value]:4};console.log(object[2],events.join("|")),console.log(Object.is(-0,-0),Object.is(0,-0),1/-0,65535);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
const events=[],value={[Symbol.toPrimitive]:o=>(events.push(o),2n)}
console.log(value+3n,value<3,value==2,333n,-8n,~0n)
try{console.log(value+3)}catch(o){console.log(o.name)}try{console.log(+value)}catch(o){console.log(o.name)}const object={[value]:4}
console.log(object[2],events.join("|"))
console.log(Object.is(-0,-0),Object.is(0,-0),1/-0,65535)

```

## prints {"mode":"copy"}: code

```
const events = [];
const value = { [Symbol.toPrimitive](hint) { events.push(hint); return 2n; } };
console.log(value + 3n, value < 3, value == 2, 1_000n / 3n, -(2n ** 3n), ~0n);
try { console.log(value + 3); } catch (error) { console.log(error.name); }
try { console.log(+value); } catch (error) { console.log(error.name); }
const object = { [value]: 4 };
console.log(object["2"], events.join("|"));
console.log(Object.is(-0, -0), Object.is(0, -0), 1 / -0, 0xFF_FF);

```
