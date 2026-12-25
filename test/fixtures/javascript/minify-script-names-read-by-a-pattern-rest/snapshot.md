## tokenizes: tokens

```
comment[0,51|2,51|0,2]// var[52,55] name[56,65] =[66,67] num[68,69] ;[69,70] var[71,74] {[75,76] name[77,86] :[86,87] name[88,92] ,[92,93] ...[94,97] name[97,103] }[104,105] =[106,107] this[108,112] ;[112,113] name[114,121] .[121,122] name[122,125] ([125,126] name[126,130] ,[130,131] name[132,138] .[138,139] name[139,149] )[149,150] ;[150,151] var[152,155] name[156,166] =[167,168] num[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: VariableDeclaration[52,70] kind="var"
    declarations: VariableDeclarator[56,69]
      id: Identifier[56,65] name="firstName"
      init: Literal[68,69] value=1 raw="1"
  body[1]: VariableDeclaration[71,113] kind="var"
    declarations: VariableDeclarator[75,112]
      id: ObjectPattern[75,105]
        properties[0]: Property[77,92] kind="init"
          key: Identifier[77,86] name="firstName"
          value: Identifier[88,92] name="read"
        properties[1]: RestElement[94,103]
          argument: Identifier[97,103] name="others"
      init: ThisExpression[108,112]
  body[2]: ExpressionStatement[114,151]
    expression: CallExpression[114,150]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments[0]: Identifier[126,130] name="read"
      arguments[1]: MemberExpression[132,149]
        object: Identifier[132,138] name="others"
        property: Identifier[139,149] name="secondName"
  body[3]: VariableDeclaration[152,171] kind="var"
    declarations: VariableDeclarator[156,170]
      id: Identifier[156,166] name="secondName"
      init: Literal[169,170] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var firstName = 1;
var { firstName: read, ...others } = this;
console.log(read, others.secondName);
var secondName = 2;
```

## prints {"mode":"minify"}: code

```
var firstName=1;var{firstName:read,...others}=this;console.log(read,others.secondName);var secondName=2;
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"toplevel":true}}: code

```
var firstName=1;var{firstName:read,...others}=this;console.log(read,others.secondName);var secondName=2;
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"toplevel":true}}: code

```
var firstName=1,{firstName:read,...others}=this;console.log(read,others.secondName);var secondName=2;
```

## prints {"mode":"copy"}: code

```
// The rest reads every global, so none is renamed.
var firstName = 1;
var { firstName: read, ...others } = this;
console.log(read, others.secondName);
var secondName = 2;

```
