## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,21] ,[21,22] name[23,28] )[28,29] {[30,31] var[32,35] name[36,41] =[42,43] name[44,52] +/-[53,54] name[55,60] ;[60,61] return[62,68] name[69,74] *[75,76] num[77,78] ;[78,79] }[80,81] name[82,85] ([85,86] num[86,87] ,[87,88] num[89,90] )[90,91] ;[91,92] name[93,96] ([96,97] num[97,98] ,[98,99] num[100,101] )[101,102] ;[102,103] class[104,109] name[110,111] {[112,113] privateId[114,120|115,120]="field" =[121,122] num[123,124] ;[124,125] name[126,130] ([130,131] )[131,132] {[133,134] return[135,141] this[142,146] .[146,147] privateId[147,153|148,153]="field" }[154,155] name[156,162] privateId[163,170|164,170]="hidden" ([170,171] )[171,172] {[173,174] }[174,175] }[176,177] name[178,183] ([183,184] new[184,187] name[188,189] ([189,190] )[190,191] .[191,192] name[192,196] ([196,197] )[197,198] )[198,199] ;[199,200] end=200
```

## parses: tree

```
Program[0,200] sourceType="module"
  body[0]: FunctionDeclaration[0,81]
    id: Identifier[9,12] name="foo"
    params[0]: Identifier[13,21] name="longName"
    params[1]: Identifier[23,28] name="other"
    body: BlockStatement[30,81]
      body[0]: VariableDeclaration[32,61] kind="var"
        declarations: VariableDeclarator[36,60]
          id: Identifier[36,41] name="local"
          init: BinaryExpression[44,60] operator="+"
            left: Identifier[44,52] name="longName"
            right: Identifier[55,60] name="other"
      body[1]: ReturnStatement[62,79]
        argument: BinaryExpression[69,78] operator="*"
          left: Identifier[69,74] name="local"
          right: Literal[77,78] value=2 raw="2"
  body[1]: ExpressionStatement[82,92]
    expression: CallExpression[82,91]
      callee: Identifier[82,85] name="foo"
      arguments[0]: Literal[86,87] value=1 raw="1"
      arguments[1]: Literal[89,90] value=2 raw="2"
  body[2]: ExpressionStatement[93,103]
    expression: CallExpression[93,102]
      callee: Identifier[93,96] name="foo"
      arguments[0]: Literal[97,98] value=3 raw="3"
      arguments[1]: Literal[100,101] value=4 raw="4"
  body[3]: ClassDeclaration[104,177]
    id: Identifier[110,111] name="A"
    body: ClassBody[112,177]
      body[0]: PropertyDefinition[114,125]
        key: PrivateIdentifier[114,120] name="field"
        value: Literal[123,124] value=1 raw="1"
      body[1]: MethodDefinition[126,155] kind="method"
        key: Identifier[126,130] name="read"
        value: FunctionExpression[130,155]
          body: BlockStatement[133,155]
            body: ReturnStatement[135,153]
              argument: MemberExpression[142,153]
                object: ThisExpression[142,146]
                property: PrivateIdentifier[147,153] name="field"
      body[2]: MethodDefinition[156,175] static kind="method"
        key: PrivateIdentifier[163,170] name="hidden"
        value: FunctionExpression[170,175]
          body: BlockStatement[173,175]
  body[4]: ExpressionStatement[178,200]
    expression: CallExpression[178,199]
      callee: Identifier[178,183] name="print"
      arguments: CallExpression[184,198]
        callee: MemberExpression[184,196]
          object: NewExpression[184,191]
            callee: Identifier[188,189] name="A"
          property: Identifier[192,196] name="read"
```

## prints {"mode":"beautify"}: code

```
function foo(longName, other) {
  var local = longName + other;
  return local * 2;
}
foo(1, 2);
foo(3, 4);
class A {
  #field=1;
  read() {
    return this.#field;
  }
  static #hidden() {}
}
print((new A()).read());
```

## prints {"mode":"minify"}: code

```
function foo(longName,other){var local=longName+other;return local*2}foo(1,2);foo(3,4);class A{#field=1;read(){return this.#field}static#hidden(){}}print((new A).read());
```

## prints {"mode":"minify","compress":{},"mangle":{},"toplevel":true}: code

```
print((new class{#o=1;read(){return this.#o}}).read());
```

## prints {"mode":"copy"}: code

```
function foo(longName, other) { var local = longName + other; return local * 2; } foo(1, 2); foo(3, 4); class A { #field = 1; read() { return this.#field } static #hidden() {} } print(new A().read());
```
