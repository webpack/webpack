## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,28] [[28,29] num[29,39] ][39,40] =[41,42] string[43,50|44,49]="large" ;[50,51] name[53,62] [[62,63] string[63,67|64,66]="01" ][67,68] =[69,70] string[71,85|72,84]="leading zero" ;[85,86] name[88,95] .[95,96] name[96,99] ([99,100] name[100,109] [[109,110] num[110,120] ][120,121] ,[121,122] name[123,132] [[132,133] string[133,145|134,144]="4294967295" ][145,146] ,[146,147] name[148,157] [[157,158] string[158,162|159,161]="01" ][162,163] )[163,164] ;[164,165] }[166,167] name[168,172] ([172,173] )[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: FunctionDeclaration[0,167]
    id: Identifier[9,13] name="read"
    body: BlockStatement[16,167]
      body[0]: ExpressionStatement[19,51]
        expression: AssignmentExpression[19,50] operator="="
          left: MemberExpression[19,40] computed
            object: Identifier[19,28] name="arguments"
            property: Literal[29,39] value=4294967295 raw="4294967295"
          right: Literal[43,50] value="large" raw="\"large\""
      body[1]: ExpressionStatement[53,86]
        expression: AssignmentExpression[53,85] operator="="
          left: MemberExpression[53,68] computed
            object: Identifier[53,62] name="arguments"
            property: Literal[63,67] value="01" raw="\"01\""
          right: Literal[71,85] value="leading zero" raw="\"leading zero\""
      body[2]: ExpressionStatement[88,165]
        expression: CallExpression[88,164]
          callee: MemberExpression[88,99]
            object: Identifier[88,95] name="console"
            property: Identifier[96,99] name="log"
          arguments[0]: MemberExpression[100,121] computed
            object: Identifier[100,109] name="arguments"
            property: Literal[110,120] value=4294967295 raw="4294967295"
          arguments[1]: MemberExpression[123,146] computed
            object: Identifier[123,132] name="arguments"
            property: Literal[133,145] value="4294967295" raw="\"4294967295\""
          arguments[2]: MemberExpression[148,163] computed
            object: Identifier[148,157] name="arguments"
            property: Literal[158,162] value="01" raw="\"01\""
  body[1]: ExpressionStatement[168,175]
    expression: CallExpression[168,174]
      callee: Identifier[168,172] name="read"
```

## prints {"mode":"beautify"}: code

```
function read() {
  arguments[4294967295] = "large";
  arguments["01"] = "leading zero";
  console.log(arguments[4294967295], arguments["4294967295"], arguments["01"]);
}
read();
```

## prints {"mode":"minify"}: code

```
function read(){arguments[4294967295]="large";arguments["01"]="leading zero";console.log(arguments[4294967295],arguments["4294967295"],arguments["01"])}read();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function read(){arguments[4294967295]="large",arguments["01"]="leading zero",console.log(arguments[4294967295],arguments[4294967295],arguments["01"])}read();
```

## prints {"mode":"copy"}: code

```
function read() {
	arguments[4294967295] = "large";
	arguments["01"] = "leading zero";
	console.log(arguments[4294967295], arguments["4294967295"], arguments["01"]);
}
read();

```
