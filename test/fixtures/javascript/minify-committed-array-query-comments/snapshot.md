## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] num[14,15] ,[15,16] num[17,18] ][18,19] ;[19,20] name[21,28] .[28,29] name[29,32] ([32,33] string[33,41|34,40]="mapped" ,[41,42] [[43,44] ...[44,47] name[47,53] ,[53,54] num[55,56] ][56,57] [[57,58] num[58,59] ][59,60] )[60,61] ;[61,62] var[63,66] name[67,73] =[74,75] [[76,77] comment[79,102|81,100|79,81]/* num[104,105] ,[105,106] num[107,108] ][109,110] ;[110,111] name[112,119] .[119,120] name[120,123] ([123,124] string[124,133|125,132]="comment" ,[133,134] [[135,136] ...[136,139] name[139,145] ,[145,146] num[147,148] ][148,149] [[149,150] num[150,151] ][151,152] )[152,153] ;[153,154] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,10] name="direct"
      init: ArrayExpression[13,19]
        elements[0]: Literal[14,15] value=4 raw="4"
        elements[1]: Literal[17,18] value=5 raw="5"
  body[1]: ExpressionStatement[21,62]
    expression: CallExpression[21,61]
      callee: MemberExpression[21,32]
        object: Identifier[21,28] name="console"
        property: Identifier[29,32] name="log"
      arguments[0]: Literal[33,41] value="mapped" raw="\"mapped\""
      arguments[1]: MemberExpression[43,60] computed
        object: ArrayExpression[43,57]
          elements[0]: SpreadElement[44,53]
            argument: Identifier[47,53] name="direct"
          elements[1]: Literal[55,56] value=2 raw="2"
        property: Literal[58,59] value=1 raw="1"
  body[2]: VariableDeclaration[63,111] kind="var"
    declarations: VariableDeclarator[67,110]
      id: Identifier[67,73] name="values"
      init: ArrayExpression[76,110]
        elements[0]: Literal[104,105] value=4 raw="4"
        elements[1]: Literal[107,108] value=5 raw="5"
  body[3]: ExpressionStatement[112,154]
    expression: CallExpression[112,153]
      callee: MemberExpression[112,123]
        object: Identifier[112,119] name="console"
        property: Identifier[120,123] name="log"
      arguments[0]: Literal[124,133] value="comment" raw="\"comment\""
      arguments[1]: MemberExpression[135,152] computed
        object: ArrayExpression[135,149]
          elements[0]: SpreadElement[136,145]
            argument: Identifier[139,145] name="values"
          elements[1]: Literal[147,148] value=2 raw="2"
        property: Literal[150,151] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var direct = [4, 5];
console.log("mapped", [...direct, 2][1]);
var values = [4, 5];
console.log("comment", [...values, 2][1]);
```

## prints {"mode":"minify"}: code

```
var direct=[4,5];console.log("mapped",[...direct,2][1]);var values=[4,5];console.log("comment",[...values,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"copy"}: code

```
var direct = [4, 5];
console.log("mapped", [...direct, 2][1]);
var values = [
	/*! KEEP initializer */
	4, 5
];
console.log("comment", [...values, 2][1]);

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"sourceType":"script"}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":true,"sourceType":"script"}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"module"}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"module"}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"sourceType":"module"}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"module","map":true}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"module","map":true}: map

```
1:0 console.log( <- 2:0 console
1:12 "mapped", <- 2:12
1:21 5), <- 1:17
1:24 console.log( <- 7:0 console
1:36 "comment", <- 7:12
1:46 [ <- 7:23
1:47 ... <- 7:24
1:50 [\n <- 3:13
2:0 /*! KEEP initializer */\n <- nothing
3:0 4, <- 5:1
3:2 5], <- 5:4
3:5 2][ <- 7:35
3:8 1]); <- 7:38
```

## prints {"mode":"minify","compress":false,"mangle":false,"sourceType":"script","module":false}: code

```
var direct=[4,5];console.log("mapped",[...direct,2][1]);var values=[
/*! KEEP initializer */
4,5];console.log("comment",[...values,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true,"pristineGlobals":false},"mangle":false,"sourceType":"script","module":false}: code

```
console.log("mapped",[...[4,5],2][1]),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true,"unused":false},"mangle":false,"sourceType":"script","module":false}: code

```
var direct=[4,5];console.log("mapped",[...direct,2][1]);var values=[
/*! KEEP initializer */
4,5];console.log("comment",[...values,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true,"evaluate":false},"mangle":false,"sourceType":"script","module":false}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true,"properties":false},"mangle":false,"sourceType":"script","module":false}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"everyComment"}}}: code

```
console.log("mapped",5),console.log("comment",[...[
/*! KEEP initializer */
4,5],2][1]);
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"noComment"}}}: code

```
console.log("mapped",5),console.log("comment",5);
```
