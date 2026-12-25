## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,126|78,126|76,78]// const[127,132] name[133,137] =[138,139] num[140,141] ;[141,142] const[143,148] name[149,155] =[156,157] string[158,194|159,193]="a much longer string than its name" ;[194,195] var[196,199] name[200,205] =[206,207] {[208,209] name[210,214] ,[214,215] name[216,222] }[223,224] ;[224,225] name[226,233] .[233,234] name[234,237] ([237,238] name[238,243] .[243,244] name[244,248] ,[248,249] name[250,255] .[255,256] name[256,262] ,[262,263] name[264,268] .[268,269] name[269,278] ([278,279] {[279,280] name[281,285] }[286,287] )[287,288] )[288,289] ;[289,290] end=291
```

## parses: tree

```
Program[0,291] sourceType="module"
  body[0]: VariableDeclaration[127,142] kind="const"
    declarations: VariableDeclarator[133,141]
      id: Identifier[133,137] name="name"
      init: Literal[140,141] value=1 raw="1"
  body[1]: VariableDeclaration[143,195] kind="const"
    declarations: VariableDeclarator[149,194]
      id: Identifier[149,155] name="longer"
      init: Literal[158,194] value="a much longer string than its name" raw="\"a much longer string than its name\""
  body[2]: VariableDeclaration[196,225] kind="var"
    declarations: VariableDeclarator[200,224]
      id: Identifier[200,205] name="keyed"
      init: ObjectExpression[208,224]
        properties[0]: Property[210,214] shorthand kind="init"
          key: Identifier[210,214] name="name"
          value: Identifier[210,214] name="name"
        properties[1]: Property[216,222] shorthand kind="init"
          key: Identifier[216,222] name="longer"
          value: Identifier[216,222] name="longer"
  body[3]: ExpressionStatement[226,290]
    expression: CallExpression[226,289]
      callee: MemberExpression[226,237]
        object: Identifier[226,233] name="console"
        property: Identifier[234,237] name="log"
      arguments[0]: MemberExpression[238,248]
        object: Identifier[238,243] name="keyed"
        property: Identifier[244,248] name="name"
      arguments[1]: MemberExpression[250,262]
        object: Identifier[250,255] name="keyed"
        property: Identifier[256,262] name="longer"
      arguments[2]: CallExpression[264,288]
        callee: MemberExpression[264,278]
          object: Identifier[264,268] name="JSON"
          property: Identifier[269,278] name="stringify"
        arguments: ObjectExpression[279,287]
          properties: Property[281,285] shorthand kind="init"
            key: Identifier[281,285] name="name"
            value: Identifier[281,285] name="name"
```

## prints {"mode":"beautify"}: code

```
const name = 1;
const longer = "a much longer string than its name";
var keyed = { name: name, longer: longer };
console.log(keyed.name, keyed.longer, JSON.stringify({ name: name }));
```

## prints {"mode":"minify"}: code

```
const name=1;const longer="a much longer string than its name";var keyed={name:name,longer:longer};console.log(keyed.name,keyed.longer,JSON.stringify({name:name}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const name=1,longer="a much longer string than its name";var keyed={name:1,longer:longer};console.log(keyed.name,keyed.longer,JSON.stringify({name:1}));
```

## prints {"mode":"minify","mangle":false,"compress":{"ecma":2015},"ecma":2015}: code

```
const name=1,longer=`a much longer string than its name`;var keyed={name:1,longer};console.log(keyed.name,keyed.longer,JSON.stringify({name:1}));
```

## prints {"mode":"copy"}: code

```
// A global `const` stays, but a shorthand printing its value after its key
// prints the value there, as any other read does.
const name = 1;
const longer = "a much longer string than its name";
var keyed = { name, longer };
console.log(keyed.name, keyed.longer, JSON.stringify({ name }));

```
