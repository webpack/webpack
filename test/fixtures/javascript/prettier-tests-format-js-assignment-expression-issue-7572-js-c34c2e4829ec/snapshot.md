## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] string[14,21|15,20]="hello" :[21,22] name[23,28] ([28,29] )[29,30] ,[30,31] string[34,109|35,108]="this-is-a-very-long-key-and-the-assignment-should-be-put-on-the-next-line" :[109,110] name[114,175] ([175,176] )[176,177] ,[177,178] string[181,202|182,201]="can-someone-explain" :[202,203] this[204,208] ([208,209] )[209,210] }[211,212] ;[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body: VariableDeclaration[0,213] kind="const"
    declarations: VariableDeclarator[6,212]
      id: Identifier[6,7] name="t"
      init: ObjectExpression[10,212]
        properties[0]: Property[14,30] kind="init"
          key: Literal[14,21] value="hello" raw="\"hello\""
          value: CallExpression[23,30]
            callee: Identifier[23,28] name="world"
        properties[1]: Property[34,177] kind="init"
          key: Literal[34,109] value="this-is-a-very-long-key-and-the-assignment-should-be-put-on-the-next-line" raw="'this-is-a-very-long-key-and-the-assignment-should-be-put-on-the-next-line'"
          value: CallExpression[114,177]
            callee: Identifier[114,175] name="orMaybeIAmMisunderstandingAndIHaveSetSomethingWrongInMyConfig"
        properties[2]: Property[181,210] kind="init"
          key: Literal[181,202] value="can-someone-explain" raw="\"can-someone-explain\""
          value: CallExpression[204,210]
            callee: ThisExpression[204,208]
```

## prints {"mode":"beautify"}: code

```
const t =
  {
    hello: world(),
    "this-is-a-very-long-key-and-the-assignment-should-be-put-on-the-next-line": orMaybeIAmMisunderstandingAndIHaveSetSomethingWrongInMyConfig(),
    "can-someone-explain": this()
  };
```

## prints {"mode":"minify"}: code

```
const t={hello:world(),"this-is-a-very-long-key-and-the-assignment-should-be-put-on-the-next-line":orMaybeIAmMisunderstandingAndIHaveSetSomethingWrongInMyConfig(),"can-someone-explain":this()};
```

## prints {"mode":"copy"}: code

```
const t = {
  "hello": world(),
  'this-is-a-very-long-key-and-the-assignment-should-be-put-on-the-next-line':
  	orMaybeIAmMisunderstandingAndIHaveSetSomethingWrongInMyConfig(),
  "can-someone-explain": this()
};

```
