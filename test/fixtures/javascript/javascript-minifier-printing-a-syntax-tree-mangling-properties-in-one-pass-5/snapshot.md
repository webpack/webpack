## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] {[11,12] string[13,22|14,21]="zQuoted" :[22,23] num[24,25] ,[25,26] name[27,33] :[33,34] num[35,36] }[37,38] ;[38,39] name[40,44] [[44,45] string[45,54|46,53]="zQuoted" ][54,55] _=[56,58] num[59,60] ;[60,61] name[62,66] .[66,67] name[67,73] _=[74,76] name[77,81] [[81,82] string[82,91|83,90]="zQuoted" ][91,92] ;[92,93] name[94,101] .[101,102] name[102,105] ([105,106] name[106,110] [[110,111] string[111,120|112,119]="zQuoted" ][120,121] ,[121,122] name[123,127] .[127,128] name[128,134] )[134,135] ;[135,136] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="var"
    declarations: VariableDeclarator[4,38]
      id: Identifier[4,8] name="conf"
      init: ObjectExpression[11,38]
        properties[0]: Property[13,25] kind="init"
          key: Literal[13,22] value="zQuoted" raw="\"zQuoted\""
          value: Literal[24,25] value=1 raw="1"
        properties[1]: Property[27,36] kind="init"
          key: Identifier[27,33] name="zPlain"
          value: Literal[35,36] value=2 raw="2"
  body[1]: ExpressionStatement[40,61]
    expression: AssignmentExpression[40,60] operator="+="
      left: MemberExpression[40,55] computed
        object: Identifier[40,44] name="conf"
        property: Literal[45,54] value="zQuoted" raw="\"zQuoted\""
      right: Literal[59,60] value=1 raw="1"
  body[2]: ExpressionStatement[62,93]
    expression: AssignmentExpression[62,92] operator="+="
      left: MemberExpression[62,73]
        object: Identifier[62,66] name="conf"
        property: Identifier[67,73] name="zPlain"
      right: MemberExpression[77,92] computed
        object: Identifier[77,81] name="conf"
        property: Literal[82,91] value="zQuoted" raw="\"zQuoted\""
  body[3]: ExpressionStatement[94,136]
    expression: CallExpression[94,135]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments[0]: MemberExpression[106,121] computed
        object: Identifier[106,110] name="conf"
        property: Literal[111,120] value="zQuoted" raw="\"zQuoted\""
      arguments[1]: MemberExpression[123,134]
        object: Identifier[123,127] name="conf"
        property: Identifier[128,134] name="zPlain"
```

## prints {"mode":"beautify"}: code

```
var conf = { zQuoted: 1, zPlain: 2 };
conf["zQuoted"] += 1;
conf.zPlain += conf["zQuoted"];
console.log(conf["zQuoted"], conf.zPlain);
```

## prints {"mode":"minify"}: code

```
var conf={zQuoted:1,zPlain:2};conf["zQuoted"]+=1;conf.zPlain+=conf["zQuoted"];console.log(conf["zQuoted"],conf.zPlain);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
var conf={o:1,u:2};conf.o+=1,conf.u+=conf.o,console.log(conf.o,conf.u);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
var conf={zQuoted:1,o:2};conf.zQuoted+=1,conf.o+=conf.zQuoted,console.log(conf.zQuoted,conf.o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
var conf={zQuoted:1,o:2};conf.zQuoted+=1,conf.o+=conf.zQuoted,console.log(conf.zQuoted,conf.o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
var conf={o:1,u:2};conf.o+=1,conf.u+=conf.o,console.log(conf.o,conf.u);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
var conf={zQuoted:1,zPlain:2};conf.zQuoted+=1,conf.zPlain+=conf.zQuoted,console.log(conf.zQuoted,conf.zPlain);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
var conf={_$zQuoted$_:1,_$zPlain$_:2};conf._$zQuoted$_+=1,conf._$zPlain$_+=conf._$zQuoted$_,console.log(conf._$zQuoted$_,conf._$zPlain$_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
var conf={_$zQuoted$S_:1,_$zPlain$S_:2};conf._$zQuoted$S_+=1,conf._$zPlain$S_+=conf._$zQuoted$S_,console.log(conf._$zQuoted$S_,conf._$zPlain$S_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
var conf={o:1,u:2};conf.o+=1,conf.u+=conf.o,console.log(conf.o,conf.u);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
var conf={zQuoted:1,zPlain:2};conf.zQuoted+=1,conf.zPlain+=conf.zQuoted,console.log(conf.zQuoted,conf.zPlain);
```

## prints {"mode":"copy"}: code

```
var conf = { "zQuoted": 1, zPlain: 2 }; conf["zQuoted"] += 1; conf.zPlain += conf["zQuoted"]; console.log(conf["zQuoted"], conf.zPlain);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
var conf={o:1,u:2};conf.o+=1,conf.u+=conf.o,console.log(conf.o,conf.u);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{}}}}: code

```
var conf={zQuoted:1,o:2};conf.zQuoted+=1,conf.o+=conf.zQuoted,console.log(conf.zQuoted,conf.o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
var conf={zQuoted:1,zPlain:2};conf.zQuoted+=1,conf.zPlain+=conf.zQuoted,console.log(conf.zQuoted,conf.zPlain);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
var conf={_$zQuoted$_:1,_$zPlain$_:2};conf._$zQuoted$_+=1,conf._$zPlain$_+=conf._$zQuoted$_,console.log(conf._$zQuoted$_,conf._$zPlain$_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
var conf={_$zQuoted$S_:1,_$zPlain$S_:2};conf._$zQuoted$S_+=1,conf._$zPlain$S_+=conf._$zQuoted$S_,console.log(conf._$zQuoted$S_,conf._$zPlain$S_);
```
