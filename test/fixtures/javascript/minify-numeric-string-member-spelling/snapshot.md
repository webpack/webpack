## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,15] ,[15,16] name[17,20] )[20,21] {[22,23] name[25,32] .[32,33] name[33,36] ([36,37] name[37,46] [[46,47] num[47,49] ][49,50] ,[50,51] name[52,61] [[61,62] string[62,66|63,65]="20" ][66,67] ,[67,68] name[69,78] [[78,79] num[79,89] ][89,90] ,[90,91] name[92,101] [[101,102] string[102,114|103,113]="4294967295" ][114,115] )[115,116] ;[116,117] name[119,126] .[126,127] name[127,130] ([130,131] name[131,140] [[140,141] string[141,145|142,144]="01" ][145,146] ,[146,147] name[148,157] [[157,158] string[158,162|159,161]="-0" ][162,163] ,[163,164] name[165,174] [[174,175] string[175,193|176,192]="9007199254740993" ][193,194] )[194,195] ;[195,196] }[197,198] )[198,199] ([199,200] string[200,206|201,205]="zero" ,[206,207] string[208,213|209,212]="one" )[213,214] ;[214,215] end=216
```

## parses: tree

```
Program[0,216] sourceType="module"
  body: ExpressionStatement[0,215]
    expression: CallExpression[0,214]
      callee: FunctionExpression[1,198]
        params[0]: Identifier[11,15] name="zero"
        params[1]: Identifier[17,20] name="one"
        body: BlockStatement[22,198]
          body[0]: ExpressionStatement[25,117]
            expression: CallExpression[25,116]
              callee: MemberExpression[25,36]
                object: Identifier[25,32] name="console"
                property: Identifier[33,36] name="log"
              arguments[0]: MemberExpression[37,50] computed
                object: Identifier[37,46] name="arguments"
                property: Literal[47,49] value=20 raw="20"
              arguments[1]: MemberExpression[52,67] computed
                object: Identifier[52,61] name="arguments"
                property: Literal[62,66] value="20" raw="\"20\""
              arguments[2]: MemberExpression[69,90] computed
                object: Identifier[69,78] name="arguments"
                property: Literal[79,89] value=4294967295 raw="4294967295"
              arguments[3]: MemberExpression[92,115] computed
                object: Identifier[92,101] name="arguments"
                property: Literal[102,114] value="4294967295" raw="\"4294967295\""
          body[1]: ExpressionStatement[119,196]
            expression: CallExpression[119,195]
              callee: MemberExpression[119,130]
                object: Identifier[119,126] name="console"
                property: Identifier[127,130] name="log"
              arguments[0]: MemberExpression[131,146] computed
                object: Identifier[131,140] name="arguments"
                property: Literal[141,145] value="01" raw="\"01\""
              arguments[1]: MemberExpression[148,163] computed
                object: Identifier[148,157] name="arguments"
                property: Literal[158,162] value="-0" raw="\"-0\""
              arguments[2]: MemberExpression[165,194] computed
                object: Identifier[165,174] name="arguments"
                property: Literal[175,193] value="9007199254740993" raw="\"9007199254740993\""
      arguments[0]: Literal[200,206] value="zero" raw="\"zero\""
      arguments[1]: Literal[208,213] value="one" raw="\"one\""
```

## prints {"mode":"beautify"}: code

```
(
  function (zero, one) {
    console.log(
      arguments[20],
      arguments["20"],
      arguments[4294967295],
      arguments["4294967295"]
    );
    console.log(
      arguments["01"],
      arguments["-0"],
      arguments["9007199254740993"]
    );
  }
)("zero", "one");
```

## prints {"mode":"minify"}: code

```
(function(zero,one){console.log(arguments[20],arguments["20"],arguments[0xffffffff],arguments["4294967295"]);console.log(arguments["01"],arguments["-0"],arguments["9007199254740993"])})("zero","one");
```

## prints {"mode":"copy"}: code

```
(function (zero, one) {
	console.log(arguments[20], arguments["20"], arguments[4294967295], arguments["4294967295"]);
	console.log(arguments["01"], arguments["-0"], arguments["9007199254740993"]);
})("zero", "one");

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(zero,one){console.log(arguments[20],arguments[20],arguments[0xffffffff],arguments[0xffffffff]),console.log(arguments["01"],arguments["-0"],arguments["9007199254740993"])}("zero","one");
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(f,e){console.log(arguments[20],arguments[20],arguments[0xffffffff],arguments[0xffffffff]),console.log(arguments["01"],arguments["-0"],arguments["9007199254740993"])}("zero","one");
```
