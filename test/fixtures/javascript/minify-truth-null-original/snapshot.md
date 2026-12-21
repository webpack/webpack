## tokenizes: tokens

```
var[9,12] name[13,14] =[15,16] num[17,20] ,[20,21] name[22,23] =[24,25] num[26,28] ;[28,29] function[38,46] name[47,53] ([53,54] )[54,55] {[56,57] var[70,73] name[74,85] =[86,87] num[88,89] ;[89,90] while[103,108] ([109,110] ([110,111] ([111,112] name[112,113] =[114,115] name[116,117] )[117,118] ?[119,120] !/~[121,122] name[122,123] :[124,125] !/~[126,127] name[127,128] ?[129,130] null[131,135] :[136,137] name[138,139] _=[140,142] name[143,144] )[144,145] &&[146,148] ++/--[149,151] name[151,162] </>/<=/>=[163,164] num[165,166] )[166,167] {[168,169] }[182,183] }[192,193] name[202,208] ([208,209] )[209,210] ;[210,211] name[220,227] .[227,228] name[228,231] ([231,232] name[232,233] ,[233,234] name[235,236] )[236,237] ;[237,238] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body[0]: VariableDeclaration[9,29] kind="var"
    declarations[0]: VariableDeclarator[13,20]
      id: Identifier[13,14] name="a"
      init: Literal[17,20] value=100 raw="100"
    declarations[1]: VariableDeclarator[22,28]
      id: Identifier[22,23] name="b"
      init: Literal[26,28] value=10 raw="10"
  body[1]: FunctionDeclaration[38,193]
    id: Identifier[47,53] name="f22464"
    body: BlockStatement[56,193]
      body[0]: VariableDeclaration[70,90] kind="var"
        declarations: VariableDeclarator[74,89]
          id: Identifier[74,85] name="brake146670"
          init: Literal[88,89] value=5 raw="5"
      body[1]: WhileStatement[103,183]
        test: LogicalExpression[110,166] operator="&&"
          left: ConditionalExpression[111,144]
            test: AssignmentExpression[112,117] operator="="
              left: Identifier[112,113] name="b"
              right: Identifier[116,117] name="a"
            consequent: UnaryExpression[121,123] prefix operator="!"
              argument: Identifier[122,123] name="a"
            alternate: ConditionalExpression[126,144]
              test: UnaryExpression[126,128] prefix operator="~"
                argument: Identifier[127,128] name="a"
              consequent: Literal[131,135] raw="null"
              alternate: AssignmentExpression[138,144] operator="+="
                left: Identifier[138,139] name="b"
                right: Identifier[143,144] name="a"
          right: BinaryExpression[149,166] operator=">"
            left: UpdateExpression[149,162] prefix operator="--"
              argument: Identifier[151,162] name="brake146670"
            right: Literal[165,166] value=0 raw="0"
        body: BlockStatement[168,183]
  body[2]: ExpressionStatement[202,211]
    expression: CallExpression[202,210]
      callee: Identifier[202,208] name="f22464"
  body[3]: ExpressionStatement[220,238]
    expression: CallExpression[220,237]
      callee: MemberExpression[220,231]
        object: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      arguments[0]: Identifier[232,233] name="a"
      arguments[1]: Identifier[235,236] name="b"
```

## prints {"mode":"beautify"}: code

```
var a = 100, b = 10;
function f22464() {
  var brake146670 = 5;
  while (((b = a) ? !a : ~a ? null : b += a) && --brake146670 > 0) {}
}
f22464();
console.log(a, b);
```

## prints {"mode":"minify"}: code

```
var a=100,b=10;function f22464(){var brake146670=5;while(((b=a)?!a:~a?null:b+=a)&&--brake146670>0){}}f22464();console.log(a,b);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
var a=100,b=10;function f22464(){for(var l=5;((b=a)?!a:!~a&&(b+=a))&&--l>0;);}f22464(),console.log(a,b);
```

## prints {"mode":"copy"}: code

```

        var a = 100, b = 10;
        function f22464() {
            var brake146670 = 5;
            while (((b = a) ? !a : ~a ? null : b += a) && --brake146670 > 0) {
            }
        }
        f22464();
        console.log(a, b);

```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":true}: code

```
var a=100,b=10;function f22464(){for(var l=5;((b=a)?!a:!~a&&(b+=a))&&--l>0;);}f22464(),console.log(a,b);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":true,"map":true}: code

```
var a=100,b=10;function f22464(){for(var l=5;((b=a)?!a:!~a&&(b+=a))&&--l>0;);}f22464(),console.log(a,b);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":true,"map":true}: map

```
1:0 var  <- 2:8
1:4 a= <- 2:12 a
1:6 100, <- 2:16
1:10 b= <- 2:21 b
1:12 10; <- 2:25
1:15 function  <- 3:8
1:24 f22464(){ <- 3:17 f22464
1:33 for( <- 5:12
1:37 var  <- 4:12
1:41 l= <- 4:16 brake146670
1:43 5; <- 4:30
1:45 ( <- 5:20
1:46 ( <- 5:21
1:47 b= <- 5:21 b
1:49 a)? <- 5:25 a
1:52 ! <- 5:30
1:53 a: <- 5:31 a
1:55 ! <- 5:35
1:56 ~ <- 5:35
1:57 a&&( <- 5:36 a
1:61 b+= <- 5:47 b
1:64 a))&& <- 5:52 a
1:69 -- <- 5:58
1:71 l> <- 5:60 brake146670
1:73 0;) <- 5:74
1:76 ;} <- 5:77
1:78 f22464(), <- 8:8 f22464
1:87 console.log( <- 9:8 console
1:99 a, <- 9:20 a
1:101 b); <- 9:23 b
```
