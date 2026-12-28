## tokenizes: tokens

```
class[0,5] name[6,12] {[13,14] string[16,23|17,22]="label" =[24,25] string[26,33|27,32]="alpha" ;[33,34] name[36,42] string[43,49|44,48]="kind" =[50,51] string[52,60|53,59]="record" ;[60,61] }[62,63] const[64,69] name[70,74] =[75,76] {[77,78] name[80,83] string[84,91|85,90]="value" ([91,92] )[92,93] {[94,95] return[96,102] string[103,109|104,108]="beta" ;[109,110] }[111,112] ,[112,113] string[115,121|116,120]="name" :[121,122] string[123,130|124,129]="gamma" }[131,132] ;[132,133] name[134,141] .[141,142] name[142,145] ([145,146] new[146,149] name[150,156] ([156,157] )[157,158] .[158,159] name[159,164] ,[164,165] name[166,172] .[172,173] name[173,177] ,[177,178] name[179,183] .[183,184] name[184,189] ,[189,190] name[191,195] .[195,196] name[196,200] )[200,201] ;[201,202] end=203
```

## parses: tree

```
Program[0,203] sourceType="module"
  body[0]: ClassDeclaration[0,63]
    id: Identifier[6,12] name="Record"
    body: ClassBody[13,63]
      body[0]: PropertyDefinition[16,34]
        key: Literal[16,23] value="label" raw="\"label\""
        value: Literal[26,33] value="alpha" raw="\"alpha\""
      body[1]: PropertyDefinition[36,61] static
        key: Literal[43,49] value="kind" raw="\"kind\""
        value: Literal[52,60] value="record" raw="\"record\""
  body[1]: VariableDeclaration[64,133] kind="const"
    declarations: VariableDeclarator[70,132]
      id: Identifier[70,74] name="data"
      init: ObjectExpression[77,132]
        properties[0]: Property[80,112] kind="get"
          key: Literal[84,91] value="value" raw="\"value\""
          value: FunctionExpression[91,112]
            body: BlockStatement[94,112]
              body: ReturnStatement[96,110]
                argument: Literal[103,109] value="beta" raw="\"beta\""
        properties[1]: Property[115,130] kind="init"
          key: Literal[115,121] value="name" raw="\"name\""
          value: Literal[123,130] value="gamma" raw="\"gamma\""
  body[2]: ExpressionStatement[134,202]
    expression: CallExpression[134,201]
      callee: MemberExpression[134,145]
        object: Identifier[134,141] name="console"
        property: Identifier[142,145] name="log"
      arguments[0]: MemberExpression[146,164]
        object: NewExpression[146,158]
          callee: Identifier[150,156] name="Record"
        property: Identifier[159,164] name="label"
      arguments[1]: MemberExpression[166,177]
        object: Identifier[166,172] name="Record"
        property: Identifier[173,177] name="kind"
      arguments[2]: MemberExpression[179,189]
        object: Identifier[179,183] name="data"
        property: Identifier[184,189] name="value"
      arguments[3]: MemberExpression[191,200]
        object: Identifier[191,195] name="data"
        property: Identifier[196,200] name="name"
```

## prints {"mode":"beautify"}: code

```
class Record {
  label="alpha";
  static kind="record";
}
const data = {
  get value() {
    return "beta";
  },
  name: "gamma",
};
console.log((new Record()).label, Record.kind, data.value, data.name);
```

## prints {"mode":"minify"}: code

```
class Record{label="alpha";static kind="record"}const data={get value(){return"beta"},name:"gamma"};console.log((new Record).label,Record.kind,data.value,data.name);
```

## prints {"mode":"minify","ecma":2020}: code

```
class Record{label="alpha";static kind="record"}const data={get value(){return"beta"},name:"gamma"};console.log((new Record).label,Record.kind,data.value,data.name);
```

## prints {"mode":"copy"}: code

```
class Record {
	"label" = "alpha";
	static "kind" = "record";
}
const data = {
	get "value"() { return "beta"; },
	"name": "gamma"
};
console.log(new Record().label, Record.kind, data.value, data.name);

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
class Record{label=`alpha`;static kind=`record`}const data={get value(){return`beta`},name:`gamma`};console.log((new Record).label,Record.kind,data.value,data.name);
```
