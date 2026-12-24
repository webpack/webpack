## tokenizes: tokens

```
var[9,12] name[13,14] =[15,16] num[17,18] ,[18,19] name[20,21] =[22,23] num[24,25] ;[25,26] var[35,38] name[39,42] =[43,44] {[45,46] name[59,62] name[63,64] ([64,65] )[65,66] {[67,68] name[85,86] ++/--[86,88] ;[88,89] return[106,112] num[113,115] ;[115,116] }[129,130] ,[130,131] name[144,147] name[148,149] ([149,150] name[150,151] )[151,152] {[153,154] name[171,172] ++/--[172,174] ;[174,175] }[188,189] ,[189,190] name[203,204] :[204,205] function[206,214] ([214,215] )[215,216] {[217,218] this[235,239] .[239,240] name[240,241] ++/--[241,243] ;[243,244] if[261,263] ([264,265] this[265,269] .[269,270] name[270,271] )[271,272] name[273,280] .[280,281] name[281,284] ([284,285] name[285,286] ,[286,287] name[288,289] )[289,290] ;[290,291] }[304,305] }[314,315] name[324,327] .[327,328] name[328,329] ([329,330] )[330,331] ;[331,332] end=338
```

## parses: tree

```
Program[0,338] sourceType="module"
  body[0]: VariableDeclaration[9,26] kind="var"
    declarations[0]: VariableDeclarator[13,18]
      id: Identifier[13,14] name="a"
      init: Literal[17,18] value=0 raw="0"
    declarations[1]: VariableDeclarator[20,25]
      id: Identifier[20,21] name="b"
      init: Literal[24,25] value=0 raw="0"
  body[1]: VariableDeclaration[35,315] kind="var"
    declarations: VariableDeclarator[39,315]
      id: Identifier[39,42] name="foo"
      init: ObjectExpression[45,315]
        properties[0]: Property[59,130] kind="get"
          key: Identifier[63,64] name="c"
          value: FunctionExpression[64,130]
            body: BlockStatement[67,130]
              body[0]: ExpressionStatement[85,89]
                expression: UpdateExpression[85,88] operator="++"
                  argument: Identifier[85,86] name="a"
              body[1]: ReturnStatement[106,116]
                argument: Literal[113,115] value=42 raw="42"
        properties[1]: Property[144,189] kind="set"
          key: Identifier[148,149] name="c"
          value: FunctionExpression[149,189]
            params: Identifier[150,151] name="c"
            body: BlockStatement[153,189]
              body: ExpressionStatement[171,175]
                expression: UpdateExpression[171,174] operator="++"
                  argument: Identifier[171,172] name="b"
        properties[2]: Property[203,305] kind="init"
          key: Identifier[203,204] name="d"
          value: FunctionExpression[206,305]
            body: BlockStatement[217,305]
              body[0]: ExpressionStatement[235,244]
                expression: UpdateExpression[235,243] operator="++"
                  argument: MemberExpression[235,241]
                    object: ThisExpression[235,239]
                    property: Identifier[240,241] name="c"
              body[1]: IfStatement[261,291]
                test: MemberExpression[265,271]
                  object: ThisExpression[265,269]
                  property: Identifier[270,271] name="c"
                consequent: ExpressionStatement[273,291]
                  expression: CallExpression[273,290]
                    callee: MemberExpression[273,284]
                      object: Identifier[273,280] name="console"
                      property: Identifier[281,284] name="log"
                    arguments[0]: Identifier[285,286] name="a"
                    arguments[1]: Identifier[288,289] name="b"
  body[2]: ExpressionStatement[324,332]
    expression: CallExpression[324,331]
      callee: MemberExpression[324,329]
        object: Identifier[324,327] name="foo"
        property: Identifier[328,329] name="d"
```

## prints {"mode":"beautify"}: code

```
var a = 0, b = 0;
var foo = {
  get c() {
    a++;
    return 42;
  },
  set c(c) {
    b++;
  },
  d: function () {
    this.c++;
    if (this.c) console.log(a, b);
  },
};
foo.d();
```

## prints {"mode":"minify"}: code

```
var a=0,b=0;var foo={get c(){a++;return 42},set c(c){b++},d:function(){this.c++;if(this.c)console.log(a,b)}};foo.d();
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify","sourceType":"script","module":false}: code

```
var a=0,b=0,foo={get c(){return a++,42},set c(c){b++},d:function(){this.c++,this.c&&console.log(a,b)}};foo.d();
```

## prints {"mode":"copy"}: code

```

        var a = 0, b = 0;
        var foo = {
            get c() {
                a++;
                return 42;
            },
            set c(c) {
                b++;
            },
            d: function() {
                this.c++;
                if (this.c) console.log(a, b);
            }
        }
        foo.d();
    

```
