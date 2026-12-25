## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] num[22,23] ;[23,24] }[25,26] var[27,30] name[31,32] =[33,34] name[35,42] .[42,43] name[43,46] ;[46,47] name[48,49] ([49,50] [[50,51] ][51,52] [[52,53] +/-[53,54] num[54,55] ][55,56] ,[56,57] [[58,59] num[59,60] ,[60,61] num[62,63] ,[63,64] num[65,66] ][66,67] [[67,68] string[68,72|69,71]="-1" ][72,73] ,[73,74] string[75,80|76,79]="abc" [[80,81] string[81,85|82,84]="01" ][85,86] ,[86,87] [[88,89] num[89,90] ][90,91] [[91,92] string[92,97|93,96]="1.5" ][97,98] ,[98,99] [[100,101] string[101,104|102,103]="a" ,[104,105] string[106,109|107,108]="b" ][109,110] [[110,111] string[111,114|112,113]="1" ][114,115] ,[115,116] string[117,122|118,121]="abc" [[122,123] +/-[123,124] name[124,132] ][132,133] )[133,134] ;[134,135] name[136,137] ([137,138] [[138,139] name[139,140] ([140,141] )[141,142] ,[142,143] num[144,145] ][145,146] [[146,147] string[147,151|148,150]="01" ][151,152] ,[152,153] string[154,158|155,157]="ab" .[158,159] name[159,160] ,[160,161] [[162,163] num[163,164] ,[164,165] num[166,167] ][167,168] .[168,169] name[169,172] ,[172,173] [[174,175] num[175,176] ,[176,177] num[178,179] ][179,180] [[180,181] name[181,184] ][184,185] ,[185,186] [[187,188] num[188,189] ,[189,190] num[191,192] ][192,193] [[193,194] string[194,202|195,201]="length" ][202,203] )[203,204] ;[204,205] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: FunctionDeclaration[0,26]
    id: Identifier[9,10] name="g"
    body: BlockStatement[13,26]
      body: ReturnStatement[15,24]
        argument: Literal[22,23] value=1 raw="1"
  body[1]: VariableDeclaration[27,47] kind="var"
    declarations: VariableDeclarator[31,46]
      id: Identifier[31,32] name="f"
      init: MemberExpression[35,46]
        object: Identifier[35,42] name="console"
        property: Identifier[43,46] name="log"
  body[2]: ExpressionStatement[48,135]
    expression: CallExpression[48,134]
      callee: Identifier[48,49] name="f"
      arguments[0]: MemberExpression[50,56] computed
        object: ArrayExpression[50,52]
        property: UnaryExpression[53,55] prefix operator="-"
          argument: Literal[54,55] value=1 raw="1"
      arguments[1]: MemberExpression[58,73] computed
        object: ArrayExpression[58,67]
          elements[0]: Literal[59,60] value=1 raw="1"
          elements[1]: Literal[62,63] value=2 raw="2"
          elements[2]: Literal[65,66] value=3 raw="3"
        property: Literal[68,72] value="-1" raw="\"-1\""
      arguments[2]: MemberExpression[75,86] computed
        object: Literal[75,80] value="abc" raw="\"abc\""
        property: Literal[81,85] value="01" raw="\"01\""
      arguments[3]: MemberExpression[88,98] computed
        object: ArrayExpression[88,91]
          elements: Literal[89,90] value=1 raw="1"
        property: Literal[92,97] value="1.5" raw="\"1.5\""
      arguments[4]: MemberExpression[100,115] computed
        object: ArrayExpression[100,110]
          elements[0]: Literal[101,104] value="a" raw="\"a\""
          elements[1]: Literal[106,109] value="b" raw="\"b\""
        property: Literal[111,114] value="1" raw="\"1\""
      arguments[5]: MemberExpression[117,133] computed
        object: Literal[117,122] value="abc" raw="\"abc\""
        property: UnaryExpression[123,132] prefix operator="-"
          argument: Identifier[124,132] name="Infinity"
  body[3]: ExpressionStatement[136,205]
    expression: CallExpression[136,204]
      callee: Identifier[136,137] name="f"
      arguments[0]: MemberExpression[138,152] computed
        object: ArrayExpression[138,146]
          elements[0]: CallExpression[139,142]
            callee: Identifier[139,140] name="g"
          elements[1]: Literal[144,145] value=1 raw="1"
        property: Literal[147,151] value="01" raw="\"01\""
      arguments[1]: MemberExpression[154,160]
        object: Literal[154,158] value="ab" raw="\"ab\""
        property: Identifier[159,160] name="x"
      arguments[2]: MemberExpression[162,172]
        object: ArrayExpression[162,168]
          elements[0]: Literal[163,164] value=1 raw="1"
          elements[1]: Literal[166,167] value=2 raw="2"
        property: Identifier[169,172] name="foo"
      arguments[3]: MemberExpression[174,185] computed
        object: ArrayExpression[174,180]
          elements[0]: Literal[175,176] value=1 raw="1"
          elements[1]: Literal[178,179] value=2 raw="2"
        property: Identifier[181,184] name="NaN"
      arguments[4]: MemberExpression[187,203] computed
        object: ArrayExpression[187,193]
          elements[0]: Literal[188,189] value=1 raw="1"
          elements[1]: Literal[191,192] value=2 raw="2"
        property: Literal[194,202] value="length" raw="\"length\""
```

## prints {"mode":"beautify"}: code

```
function g() {
  return 1;
}
var f = console.log;
f(
  [][-1],
  [1, 2, 3]["-1"],
  "abc"["01"],
  [1]["1.5"],
  ["a", "b"]["1"],
  "abc"[-Infinity]
);
f([g(), 1]["01"], "ab".x, [1, 2].foo, [1, 2][NaN], [1, 2]["length"]);
```

## prints {"mode":"minify"}: code

```
function g(){return 1}var f=console.log;f([][-1],[1,2,3]["-1"],"abc"["01"],[1]["1.5"],["a","b"]["1"],"abc"[-Infinity]);f([g(),1]["01"],"ab".x,[1,2].foo,[1,2][NaN],[1,2]["length"]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(){return 1}var f=console.log;f([][-1],void 0,void 0,void 0,"b",void 0),f(void g(),"ab".x,void 0,void 0,2);
```

## prints {"mode":"copy"}: code

```
function g() { return 1; }
var f = console.log;
f([][-1], [1, 2, 3]["-1"], "abc"["01"], [1]["1.5"], ["a", "b"]["1"], "abc"[-Infinity]);
f([g(), 1]["01"], "ab".x, [1, 2].foo, [1, 2][NaN], [1, 2]["length"]);

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
var n=console.log;n([][-1],void 0,void 0,void 0,"b",void 0),n(void 0,"ab".x,void 0,void 0,2);
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{},"mangle":false,"map":true}: code

```
function g(){return 1}var f=console.log;f([][-1],void 0,void 0,void 0,"b",void 0),f(void g(),"ab".x,void 0,void 0,2);
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 g(){ <- 1:9 g
1:13 return  <- 1:15
1:20 1} <- 1:22
1:22 var  <- 2:0
1:26 f= <- 2:4 f
1:28 console.log; <- 2:8 console
1:40 f( <- 3:0 f
1:42 [][ <- 3:2
1:45 -1], <- 3:5
1:49 void 0, <- 3:10
1:56 void 0, <- 3:27
1:63 void 0, <- 3:40
1:70 "b", <- 3:58
1:74 void 0), <- 3:69
1:82 f( <- 4:0 f
1:84 void  <- 4:2
1:89 g(), <- 4:3 g
1:93 "ab".x, <- 4:18
1:100 void 0, <- 4:26
1:107 void 0, <- 4:38
1:114 2); <- 4:51
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false,"map":true}: code

```
var f=console.log;f([][-1],void 0,void 0,void 0,"b",void 0),f(void 0,"ab".x,void 0,void 0,2);
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false,"map":true}: map

```
1:0 var  <- 2:0
1:4 f= <- 2:4 f
1:6 console.log; <- 2:8 console
1:18 f( <- 3:0 f
1:20 [][ <- 3:2
1:23 -1], <- 3:5
1:27 void 0, <- 3:10
1:34 void 0, <- 3:27
1:41 void 0, <- 3:40
1:48 "b", <- 3:58
1:52 void 0), <- 3:69
1:60 f( <- 4:0 f
1:62 void 0, <- 4:2
1:69 "ab".x, <- 4:18
1:76 void 0, <- 4:26
1:83 void 0, <- 4:38
1:90 2); <- 4:51
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false}: code

```
var f=console.log;f([][-1],void 0,void 0,void 0,"b",void 0),f(void 0,"ab".x,void 0,void 0,2);
```
