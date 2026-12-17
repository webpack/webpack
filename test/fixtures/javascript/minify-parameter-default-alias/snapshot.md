## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([14,15] function[15,23] ([24,25] name[25,30] ,[30,31] name[32,38] =[39,40] name[41,46] ,[46,47] name[48,53] =[54,55] name[56,62] )[62,63] {[64,65] return[68,74] name[75,80] ;[80,81] }[83,84] )[84,85] ([85,86] num[86,87] )[87,88] )[89,90] ;[90,91] name[92,99] .[99,100] name[100,103] ([103,104] ([106,107] function[107,115] ([116,117] name[117,122] ,[122,123] name[124,130] =[131,132] name[133,138] ,[138,139] name[140,145] =[146,147] name[148,154] )[154,155] {[156,157] return[160,166] name[167,172] ;[172,173] }[175,176] )[176,177] ([177,178] num[178,179] ,[179,180] num[181,182] )[182,183] )[184,185] ;[185,186] name[187,194] .[194,195] name[195,198] ([198,199] ([201,202] function[202,210] ([211,212] name[212,217] ,[217,218] name[219,225] =[226,227] name[228,233] )[233,234] {[235,236] return[239,245] [[246,247] name[247,253] ,[253,254] name[255,264] .[264,265] name[265,271] ][271,272] ;[272,273] }[275,276] )[276,277] ([277,278] num[278,279] )[279,280] )[281,282] ;[282,283] name[284,291] .[291,292] name[292,295] ([295,296] ([298,299] function[299,307] ([308,309] name[309,314] ,[314,315] name[316,322] =[323,324] name[325,330] )[330,331] {[332,333] return[336,342] name[343,347] ([347,348] string[348,355|349,354]="first" )[355,356] +/-[357,358] name[359,365] ;[365,366] }[368,369] )[369,370] ([370,371] num[371,372] )[372,373] )[374,375] ;[375,376] end=377
```

## parses: tree

```
Program[0,377] sourceType="module"
  body[0]: ExpressionStatement[0,91]
    expression: CallExpression[0,90]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[14,88]
        callee: FunctionExpression[15,84]
          params[0]: Identifier[25,30] name="first"
          params[1]: AssignmentPattern[32,46]
            left: Identifier[32,38] name="second"
            right: Identifier[41,46] name="first"
          params[2]: AssignmentPattern[48,62]
            left: Identifier[48,53] name="third"
            right: Identifier[56,62] name="second"
          body: BlockStatement[64,84]
            body: ReturnStatement[68,81]
              argument: Identifier[75,80] name="third"
        arguments: Literal[86,87] value=3 raw="3"
  body[1]: ExpressionStatement[92,186]
    expression: CallExpression[92,185]
      callee: MemberExpression[92,103]
        object: Identifier[92,99] name="console"
        property: Identifier[100,103] name="log"
      arguments: CallExpression[106,183]
        callee: FunctionExpression[107,176]
          params[0]: Identifier[117,122] name="first"
          params[1]: AssignmentPattern[124,138]
            left: Identifier[124,130] name="second"
            right: Identifier[133,138] name="first"
          params[2]: AssignmentPattern[140,154]
            left: Identifier[140,145] name="third"
            right: Identifier[148,154] name="second"
          body: BlockStatement[156,176]
            body: ReturnStatement[160,173]
              argument: Identifier[167,172] name="third"
        arguments[0]: Literal[178,179] value=3 raw="3"
        arguments[1]: Literal[181,182] value=4 raw="4"
  body[2]: ExpressionStatement[187,283]
    expression: CallExpression[187,282]
      callee: MemberExpression[187,198]
        object: Identifier[187,194] name="console"
        property: Identifier[195,198] name="log"
      arguments: CallExpression[201,280]
        callee: FunctionExpression[202,276]
          params[0]: Identifier[212,217] name="first"
          params[1]: AssignmentPattern[219,233]
            left: Identifier[219,225] name="second"
            right: Identifier[228,233] name="first"
          body: BlockStatement[235,276]
            body: ReturnStatement[239,273]
              argument: ArrayExpression[246,272]
                elements[0]: Identifier[247,253] name="second"
                elements[1]: MemberExpression[255,271]
                  object: Identifier[255,264] name="arguments"
                  property: Identifier[265,271] name="length"
        arguments: Literal[278,279] value=3 raw="3"
  body[3]: ExpressionStatement[284,376]
    expression: CallExpression[284,375]
      callee: MemberExpression[284,295]
        object: Identifier[284,291] name="console"
        property: Identifier[292,295] name="log"
      arguments: CallExpression[298,373]
        callee: FunctionExpression[299,369]
          params[0]: Identifier[309,314] name="first"
          params[1]: AssignmentPattern[316,330]
            left: Identifier[316,322] name="second"
            right: Identifier[325,330] name="first"
          body: BlockStatement[332,369]
            body: ReturnStatement[336,366]
              argument: BinaryExpression[343,365] operator="+"
                left: CallExpression[343,356]
                  callee: Identifier[343,347] name="eval"
                  arguments: Literal[348,355] value="first" raw="\"first\""
                right: Identifier[359,365] name="second"
        arguments: Literal[371,372] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (first, second = first, third = second) {
    return third;
  }(3)
);
console.log(
  function (first, second = first, third = second) {
    return third;
  }(3, 4)
);
console.log(
  function (first, second = first) {
    return [second, arguments.length];
  }(3)
);
console.log(
  function (first, second = first) {
    return eval("first") + second;
  }(3)
);
```

## prints {"mode":"minify"}: code

```
console.log(function(first,second=first,third=second){return third}(3));console.log(function(first,second=first,third=second){return third}(3,4));console.log(function(first,second=first){return[second,arguments.length]}(3));console.log(function(first,second=first){return eval("first")+second}(3));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(function(second=3,third=second){return third}()),console.log(function(second=3,third=second){return third}(4)),console.log(function(first,second=first){return[second,arguments.length]}(3)),console.log(function(first,second=first){return eval("first")+second}(3));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(function(o=3,t=o){return t}()),console.log(function(o=3,t=o){return t}(4)),console.log(function(n,o=n){return[o,arguments.length]}(3)),console.log(function(first,second=first){return eval("first")+second}(3));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(second=3,third=second){return third}()),console.log(function(second=3,third=second){return third}(4)),console.log(function(first,second=first){return[second,arguments.length]}(3)),console.log(function(first,second=first){return eval("first")+second}(3));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(function(o=3,t=o){return t}()),console.log(function(o=3,t=o){return t}(4)),console.log(function(n,o=n){return[o,arguments.length]}(3)),console.log(function(first,second=first){return eval("first")+second}(3));
```

## prints {"mode":"copy"}: code

```
console.log(
	(function (first, second = first, third = second) {
		return third;
	})(3)
);
console.log(
	(function (first, second = first, third = second) {
		return third;
	})(3, 4)
);
console.log(
	(function (first, second = first) {
		return [second, arguments.length];
	})(3)
);
console.log(
	(function (first, second = first) {
		return eval("first") + second;
	})(3)
);

```
