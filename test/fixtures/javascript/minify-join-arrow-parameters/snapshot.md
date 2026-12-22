## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] const[20,25] name[26,29] =[30,31] ([32,33] name[33,38] )[38,39] =>[40,42] [[43,44] string[44,47|45,46]="a" ,[47,48] +/-[49,50] name[50,51] ,[51,52] string[53,56|54,55]="b" ][56,57] .[57,58] name[58,62] ([62,63] string[63,65|64,64]="" )[65,66] ;[66,67] const[69,74] name[75,79] =[80,81] ([82,83] )[83,84] =>[85,87] [[88,89] string[89,92|90,91]="c" ,[92,93] +/-[94,95] name[95,96] ,[96,97] string[98,101|99,100]="d" ][101,102] .[102,103] name[103,107] ([107,108] string[108,110|109,109]="" )[110,111] ;[111,112] return[114,120] name[121,124] ([124,125] num[125,126] )[126,127] +/-[128,129] name[130,134] ([134,135] )[135,136] ;[136,137] }[138,139] name[140,147] .[147,148] name[148,151] ([151,152] name[152,156] ([156,157] num[157,158] )[158,159] )[159,160] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: FunctionDeclaration[0,139]
    id: Identifier[9,13] name="join"
    params: Identifier[14,15] name="x"
    body: BlockStatement[17,139]
      body[0]: VariableDeclaration[20,67] kind="const"
        declarations: VariableDeclarator[26,66]
          id: Identifier[26,29] name="one"
          init: ArrowFunctionExpression[32,66] expression
            params: Identifier[33,38] name="value"
            body: CallExpression[43,66]
              callee: MemberExpression[43,62]
                object: ArrayExpression[43,57]
                  elements[0]: Literal[44,47] value="a" raw="\"a\""
                  elements[1]: UnaryExpression[49,51] prefix operator="+"
                    argument: Identifier[50,51] name="x"
                  elements[2]: Literal[53,56] value="b" raw="\"b\""
                property: Identifier[58,62] name="join"
              arguments: Literal[63,65] raw="\"\""
      body[1]: VariableDeclaration[69,112] kind="const"
        declarations: VariableDeclarator[75,111]
          id: Identifier[75,79] name="none"
          init: ArrowFunctionExpression[82,111] expression
            body: CallExpression[88,111]
              callee: MemberExpression[88,107]
                object: ArrayExpression[88,102]
                  elements[0]: Literal[89,92] value="c" raw="\"c\""
                  elements[1]: UnaryExpression[94,96] prefix operator="+"
                    argument: Identifier[95,96] name="x"
                  elements[2]: Literal[98,101] value="d" raw="\"d\""
                property: Identifier[103,107] name="join"
              arguments: Literal[108,110] raw="\"\""
      body[2]: ReturnStatement[114,137]
        argument: BinaryExpression[121,136] operator="+"
          left: CallExpression[121,127]
            callee: Identifier[121,124] name="one"
            arguments: Literal[125,126] value=1 raw="1"
          right: CallExpression[130,136]
            callee: Identifier[130,134] name="none"
  body[1]: ExpressionStatement[140,161]
    expression: CallExpression[140,160]
      callee: MemberExpression[140,151]
        object: Identifier[140,147] name="console"
        property: Identifier[148,151] name="log"
      arguments: CallExpression[152,159]
        callee: Identifier[152,156] name="join"
        arguments: Literal[157,158] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function join(x) {
  const one = (value) => ["a", +x, "b"].join("");
  const none = () => ["c", +x, "d"].join("");
  return one(1) + none();
}
console.log(join(2));
```

## prints {"mode":"minify"}: code

```
function join(x){const one=value=>["a",+x,"b"].join("");const none=()=>["c",+x,"d"].join("");return one(1)+none()}console.log(join(2));
```

## prints {"mode":"copy"}: code

```
function join(x) {
	const one = (value) => ["a", +x, "b"].join("");
	const none = () => ["c", +x, "d"].join("");
	return one(1) + none();
}
console.log(join(2));

```

## prints {"mode":"minify","compress":{"inline":false,"toplevel":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
function join(x){let one=value=>"a"+ +x+"b",none=()=>"c"+ +x+"d";return one()+none()}console.log(join(2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log("a2bc2d");
```
