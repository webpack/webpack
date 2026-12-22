## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] string[12,20|13,19]="script" ;[20,21] var[22,25] name[26,30] =[31,32] ([33,34] )[34,35] =>[36,38] this[39,43] .[43,44] name[44,49] ;[49,50] var[51,54] name[55,63] =[64,65] {[66,67] name[69,74] :[74,75] string[76,84|77,83]="method" ,[84,85] name[87,91] ([91,92] )[92,93] {[94,95] return[98,104] ([105,106] ([106,107] )[107,108] =>[109,111] this[112,116] .[116,117] name[117,122] )[122,123] ([123,124] )[124,125] ;[125,126] }[128,129] }[130,131] ;[131,132] name[133,140] .[140,141] name[141,144] ([144,145] name[145,149] ([149,150] )[150,151] ,[151,152] name[153,161] .[161,162] name[162,166] ([166,167] )[167,168] )[168,169] ;[169,170] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,20]
      id: Identifier[4,9] name="label"
      init: Literal[12,20] value="script" raw="\"script\""
  body[1]: VariableDeclaration[22,50] kind="var"
    declarations: VariableDeclarator[26,49]
      id: Identifier[26,30] name="read"
      init: ArrowFunctionExpression[33,49] expression
        body: MemberExpression[39,49]
          object: ThisExpression[39,43]
          property: Identifier[44,49] name="label"
  body[2]: VariableDeclaration[51,132] kind="var"
    declarations: VariableDeclarator[55,131]
      id: Identifier[55,63] name="receiver"
      init: ObjectExpression[66,131]
        properties[0]: Property[69,84] kind="init"
          key: Identifier[69,74] name="label"
          value: Literal[76,84] value="method" raw="\"method\""
        properties[1]: Property[87,129] method kind="init"
          key: Identifier[87,91] name="read"
          value: FunctionExpression[91,129]
            body: BlockStatement[94,129]
              body: ReturnStatement[98,126]
                argument: CallExpression[105,125]
                  callee: ArrowFunctionExpression[106,122] expression
                    body: MemberExpression[112,122]
                      object: ThisExpression[112,116]
                      property: Identifier[117,122] name="label"
  body[3]: ExpressionStatement[133,170]
    expression: CallExpression[133,169]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments[0]: CallExpression[145,151]
        callee: Identifier[145,149] name="read"
      arguments[1]: CallExpression[153,168]
        callee: MemberExpression[153,166]
          object: Identifier[153,161] name="receiver"
          property: Identifier[162,166] name="read"
```

## prints {"mode":"beautify"}: code

```
var label = "script";
var read = () => this.label;
var receiver = {
  label: "method",
  read() {
    return (() => this.label)();
  },
};
console.log(read(), receiver.read());
```

## prints {"mode":"minify"}: code

```
var label="script";var read=()=>this.label;var receiver={label:"method",read(){return(()=>this.label)()}};console.log(read(),receiver.read());
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
var label="script",read=()=>this.label,receiver={label:"method",read(){return this.label}};console.log(read(),receiver.read());
```

## prints {"mode":"copy"}: code

```
var label = "script";
var read = () => this.label;
var receiver = {
	label: "method",
	read() {
		return (() => this.label)();
	}
};
console.log(read(), receiver.read());

```
