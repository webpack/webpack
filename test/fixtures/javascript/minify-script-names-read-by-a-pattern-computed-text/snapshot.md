## tokenizes: tokens

```
comment[0,48|2,48|0,2]// var[49,52] name[53,62] =[63,64] num[65,66] ;[66,67] var[68,71] name[72,76] =[77,78] string[79,86|80,85]="first" ;[86,87] var[88,91] {[92,93] [[94,95] name[95,99] +/-[100,101] string[102,108|103,107]="Name" ][108,109] :[109,110] name[111,115] }[116,117] =[118,119] this[120,124] ;[124,125] name[126,133] .[133,134] name[134,137] ([137,138] name[138,142] )[142,143] ;[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body[0]: VariableDeclaration[49,67] kind="var"
    declarations: VariableDeclarator[53,66]
      id: Identifier[53,62] name="firstName"
      init: Literal[65,66] value=1 raw="1"
  body[1]: VariableDeclaration[68,87] kind="var"
    declarations: VariableDeclarator[72,86]
      id: Identifier[72,76] name="part"
      init: Literal[79,86] value="first" raw="\"first\""
  body[2]: VariableDeclaration[88,125] kind="var"
    declarations: VariableDeclarator[92,124]
      id: ObjectPattern[92,117]
        properties: Property[94,115] computed kind="init"
          key: BinaryExpression[95,108] operator="+"
            left: Identifier[95,99] name="part"
            right: Literal[102,108] value="Name" raw="\"Name\""
          value: Identifier[111,115] name="read"
      init: ThisExpression[120,124]
  body[3]: ExpressionStatement[126,144]
    expression: CallExpression[126,143]
      callee: MemberExpression[126,137]
        object: Identifier[126,133] name="console"
        property: Identifier[134,137] name="log"
      arguments: Identifier[138,142] name="read"
```

## prints {"mode":"beautify"}: code

```
var firstName = 1;
var part = "first";
var { [part + "Name"]: read } = this;
console.log(read);
```

## prints {"mode":"minify"}: code

```
var firstName=1;var part="first";var{[part+"Name"]:read}=this;console.log(read);
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"toplevel":true}}: code

```
var firstName=1;var part="first";var{[part+"Name"]:read}=this;console.log(read);
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"toplevel":true}}: code

```
var firstName=1,part="first",{[part+"Name"]:read}=this;console.log(read);
```

## prints {"mode":"copy"}: code

```
// The key names any global, so none is renamed.
var firstName = 1;
var part = "first";
var { [part + "Name"]: read } = this;
console.log(read);

```
