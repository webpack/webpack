## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] {[13,14] name[16,19] ([19,20] name[20,21] ,[21,22] name[23,24] )[24,25] {[26,27] return[30,36] name[37,38] +/-[39,40] name[41,42] ;[42,43] }[45,46] }[47,48] ;[48,49] name[50,57] .[57,58] name[58,61] ([61,62] name[62,66] .[66,67] name[67,70] ([70,71] num[71,72] ,[72,73] num[74,75] )[75,76] ,[76,77] {[78,79] name[81,84] ([84,85] name[85,86] ,[86,87] name[88,89] )[89,90] {[91,92] return[95,101] name[102,103] +/-[104,105] name[106,107] ;[107,108] }[110,111] }[112,113] .[113,114] name[114,117] ([117,118] num[118,119] ,[119,120] num[121,122] )[122,123] )[123,124] ;[124,125] name[126,133] .[133,134] name[134,137] ([137,138] {[138,139] name[141,145] ([145,146] )[146,147] {[148,149] return[152,158] {[159,160] name[161,165] :[165,166] num[167,168] ,[168,169] name[170,175] :[175,176] num[177,178] }[179,180] ;[180,181] }[183,184] }[185,186] .[186,187] name[187,191] ([191,192] )[192,193] )[193,194] ;[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="module"
  body[0]: VariableDeclaration[0,49] kind="const"
    declarations: VariableDeclarator[6,48]
      id: Identifier[6,10] name="held"
      init: ObjectExpression[13,48]
        properties: Property[16,46] method kind="init"
          key: Identifier[16,19] name="add"
          value: FunctionExpression[19,46]
            params[0]: Identifier[20,21] name="a"
            params[1]: Identifier[23,24] name="b"
            body: BlockStatement[26,46]
              body: ReturnStatement[30,43]
                argument: BinaryExpression[37,42] operator="+"
                  left: Identifier[37,38] name="a"
                  right: Identifier[41,42] name="b"
  body[1]: ExpressionStatement[50,125]
    expression: CallExpression[50,124]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments[0]: CallExpression[62,76]
        callee: MemberExpression[62,70]
          object: Identifier[62,66] name="held"
          property: Identifier[67,70] name="add"
        arguments[0]: Literal[71,72] value=1 raw="1"
        arguments[1]: Literal[74,75] value=2 raw="2"
      arguments[1]: CallExpression[78,123]
        callee: MemberExpression[78,117]
          object: ObjectExpression[78,113]
            properties: Property[81,111] method kind="init"
              key: Identifier[81,84] name="add"
              value: FunctionExpression[84,111]
                params[0]: Identifier[85,86] name="a"
                params[1]: Identifier[88,89] name="b"
                body: BlockStatement[91,111]
                  body: ReturnStatement[95,108]
                    argument: BinaryExpression[102,107] operator="+"
                      left: Identifier[102,103] name="a"
                      right: Identifier[106,107] name="b"
          property: Identifier[114,117] name="add"
        arguments[0]: Literal[118,119] value=3 raw="3"
        arguments[1]: Literal[121,122] value=4 raw="4"
  body[2]: ExpressionStatement[126,195]
    expression: CallExpression[126,194]
      callee: MemberExpression[126,137]
        object: Identifier[126,133] name="console"
        property: Identifier[134,137] name="log"
      arguments: CallExpression[138,193]
        callee: MemberExpression[138,191]
          object: ObjectExpression[138,186]
            properties: Property[141,184] method kind="init"
              key: Identifier[141,145] name="pair"
              value: FunctionExpression[145,184]
                body: BlockStatement[148,184]
                  body: ReturnStatement[152,181]
                    argument: ObjectExpression[159,180]
                      properties[0]: Property[161,168] kind="init"
                        key: Identifier[161,165] name="left"
                        value: Literal[167,168] value=1 raw="1"
                      properties[1]: Property[170,178] kind="init"
                        key: Identifier[170,175] name="right"
                        value: Literal[177,178] value=2 raw="2"
          property: Identifier[187,191] name="pair"
```

## prints {"mode":"beautify"}: code

```
const held = {
  add(a, b) {
    return a + b;
  },
};
console.log(
  held.add(1, 2),
  {
    add(a, b) {
      return a + b;
    },
  }.add(3, 4)
);
console.log(
  {
    pair() {
      return { left: 1, right: 2 };
    },
  }.pair()
);
```

## prints {"mode":"minify"}: code

```
const held={add(a,b){return a+b}};console.log(held.add(1,2),{add(a,b){return a+b}}.add(3,4));console.log({pair(){return{left:1,right:2}}}.pair());
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{},"mangle":false}: code

```
const held={add(a,b){return a+b}};console.log(held.add(1,2),7),console.log({left:1,right:2});
```

## prints {"mode":"copy"}: code

```
const held = {
	add(a, b) {
		return a + b;
	}
};
console.log(held.add(1, 2), {
	add(a, b) {
		return a + b;
	}
}.add(3, 4));
console.log({
	pair() {
		return { left: 1, right: 2 };
	}
}.pair());

```
