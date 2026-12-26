## tokenizes: tokens

```
comment[0,48|2,48|0,2]// var[49,52] name[53,62] =[63,64] num[65,66] ;[66,67] var[68,71] name[72,75] =[76,77] string[78,89|79,88]="firstName" ;[89,90] var[91,94] {[95,96] [[97,98] name[98,101] ][101,102] :[102,103] name[104,108] }[109,110] =[111,112] this[113,117] ;[117,118] name[119,126] .[126,127] name[127,130] ([130,131] name[131,135] )[135,136] ;[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: VariableDeclaration[49,67] kind="var"
    declarations: VariableDeclarator[53,66]
      id: Identifier[53,62] name="firstName"
      init: Literal[65,66] value=1 raw="1"
  body[1]: VariableDeclaration[68,90] kind="var"
    declarations: VariableDeclarator[72,89]
      id: Identifier[72,75] name="key"
      init: Literal[78,89] value="firstName" raw="\"firstName\""
  body[2]: VariableDeclaration[91,118] kind="var"
    declarations: VariableDeclarator[95,117]
      id: ObjectPattern[95,110]
        properties: Property[97,108] computed kind="init"
          key: Identifier[98,101] name="key"
          value: Identifier[104,108] name="read"
      init: ThisExpression[113,117]
  body[3]: ExpressionStatement[119,137]
    expression: CallExpression[119,136]
      callee: MemberExpression[119,130]
        object: Identifier[119,126] name="console"
        property: Identifier[127,130] name="log"
      arguments: Identifier[131,135] name="read"
```

## prints {"mode":"beautify"}: code

```
var firstName = 1;
var key = "firstName";
var { [key]: read } = this;
console.log(read);
```

## prints {"mode":"minify"}: code

```
var firstName=1;var key="firstName";var{[key]:read}=this;console.log(read);
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"toplevel":true}}: code

```
var firstName=1;var key="firstName";var{[key]:read}=this;console.log(read);
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"toplevel":true}}: code

```
var firstName=1,key="firstName",{[key]:read}=this;console.log(read);
```

## prints {"mode":"copy"}: code

```
// The key names any global, so none is renamed.
var firstName = 1;
var key = "firstName";
var { [key]: read } = this;
console.log(read);

```
