## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] name[16,17] :[17,18] string[19,22|20,21]="a" comment[23,50|25,48|23,25]/* ,[50,51] comment[55,70|57,68|55,57]/* name[73,74] :[74,75] string[76,79|77,78]="b" ,[79,80] }[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: VariableDeclaration[0,83] kind="const"
    declarations: VariableDeclarator[6,82]
      id: Identifier[6,9] name="foo"
      init: ObjectExpression[12,82]
        properties[0]: Property[16,22] kind="init"
          key: Identifier[16,17] name="a"
          value: Literal[19,22] value="a" raw="'a'"
        properties[1]: Property[73,79] kind="init"
          key: Identifier[73,74] name="b"
          value: Literal[76,79] value="b" raw="'b'"
```

## prints {"mode":"beautify"}: code

```
const foo = {
  a: "a",
  b: "b",
};
```

## prints {"mode":"minify"}: code

```
const foo={a:"a",b:"b"};
```

## prints {"mode":"copy"}: code

```
const foo = {
  a: 'a' /* comment for this line */,

  /* Section B */
  b: 'b',
};

```
