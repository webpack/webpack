## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] function[94,102] name[103,107] ([107,108] )[108,109] {[110,111] return[112,118] this[119,123] .[123,124] name[124,130] ;[130,131] }[132,133] function[134,142] name[143,146] ([146,147] )[147,148] {[149,150] return[151,157] string[158,166|159,165]="leaked" in[167,169] this[170,174] ;[174,175] }[176,177] function[178,186] name[187,191] ([191,192] name[192,198] )[198,199] {[200,201] return[202,208] name[209,215] .[215,216] name[216,222] ;[222,223] }[224,225] name[226,233] .[233,234] name[234,237] ([237,238] name[238,242] ([242,243] )[243,244] ,[244,245] name[246,249] ([249,250] )[250,251] ,[251,252] name[253,257] .[257,258] name[258,262] ([262,263] this[263,267] )[267,268] ,[268,269] name[270,274] .[274,275] name[275,280] ([280,281] this[281,285] )[285,286] ,[286,287] name[288,292] .[292,293] name[293,297] ([297,298] this[298,302] )[302,303] ([303,304] )[304,305] )[305,306] ;[306,307] name[308,315] .[315,316] name[316,319] ([319,320] name[320,324] ([324,325] this[325,329] )[329,330] )[330,331] ;[331,332] end=333
```

## parses: tree

```
Program[0,333] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: FunctionDeclaration[94,133]
    id: Identifier[103,107] name="read"
    body: BlockStatement[110,133]
      body: ReturnStatement[112,131]
        argument: MemberExpression[119,130]
          object: ThisExpression[119,123]
          property: Identifier[124,130] name="leaked"
  body[2]: FunctionDeclaration[134,177]
    id: Identifier[143,146] name="has"
    body: BlockStatement[149,177]
      body: ReturnStatement[151,175]
        argument: BinaryExpression[158,174] operator="in"
          left: Literal[158,166] value="leaked" raw="\"leaked\""
          right: ThisExpression[170,174]
  body[3]: FunctionDeclaration[178,225]
    id: Identifier[187,191] name="from"
    params: Identifier[192,198] name="object"
    body: BlockStatement[200,225]
      body: ReturnStatement[202,223]
        argument: MemberExpression[209,222]
          object: Identifier[209,215] name="object"
          property: Identifier[216,222] name="leaked"
  body[4]: ExpressionStatement[226,307]
    expression: CallExpression[226,306]
      callee: MemberExpression[226,237]
        object: Identifier[226,233] name="console"
        property: Identifier[234,237] name="log"
      arguments[0]: CallExpression[238,244]
        callee: Identifier[238,242] name="read"
      arguments[1]: CallExpression[246,251]
        callee: Identifier[246,249] name="has"
      arguments[2]: CallExpression[253,268]
        callee: MemberExpression[253,262]
          object: Identifier[253,257] name="read"
          property: Identifier[258,262] name="call"
        arguments: ThisExpression[263,267]
      arguments[3]: CallExpression[270,286]
        callee: MemberExpression[270,280]
          object: Identifier[270,274] name="read"
          property: Identifier[275,280] name="apply"
        arguments: ThisExpression[281,285]
      arguments[4]: CallExpression[288,305]
        callee: CallExpression[288,303]
          callee: MemberExpression[288,297]
            object: Identifier[288,292] name="read"
            property: Identifier[293,297] name="bind"
          arguments: ThisExpression[298,302]
  body[5]: ExpressionStatement[308,332]
    expression: CallExpression[308,331]
      callee: MemberExpression[308,319]
        object: Identifier[308,315] name="console"
        property: Identifier[316,319] name="log"
      arguments: CallExpression[320,330]
        callee: Identifier[320,324] name="from"
        arguments: ThisExpression[325,329]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;function read(){return this.leaked}function has(){return"leaked"in this}function from(object){return object.leaked}console.log(read(),has(),read.call(this),read.apply(this),read.bind(this)());console.log(from(this));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1;function read(){return this.leaked}function has(){return"leaked"in this}function from(object){return object.leaked}console.log(read(),has(),read.call(this),read.apply(this),read.bind(this)()),console.log(from(this));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1;function e(){return this.leaked}console.log(e(),function(){return"leaked"in this}(),e.call(this),e.apply(this),e.bind(this)()),console.log(this.leaked);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1;function read(){return this.leaked}function has(){return"leaked"in this}function from(object){return object.leaked}console.log(read(),has(),read.call(this),read.apply(this),read.bind(this)()),console.log(from(this));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1
function read(){return this.leaked}function has(){return"leaked"in this}function from(e){return e.leaked}console.log(read(),has(),read.call(this),read.apply(this),read.bind(this)())
console.log(from(this))

```
