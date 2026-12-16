## tokenizes: tokens

```
const[0,5] name[6,23] =[24,25] comment[26,45|28,43|26,28]/* ([46,47] comment[50,63|52,61|50,52]/* {[66,67] name[72,75] :[75,76] name[77,80] }[83,84] )[85,86] ;[86,87] const[89,94] name[95,113] =[114,115] comment[116,135|118,133|116,118]/* ([136,137] comment[139,152|141,150|139,141]/* {[154,155] name[160,163] :[163,164] name[165,168] }[171,172] )[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: VariableDeclaration[0,87] kind="const"
    declarations: VariableDeclarator[6,86]
      id: Identifier[6,23] name="objectWithComment"
      init: ObjectExpression[66,84]
        properties: Property[72,80] kind="init"
          key: Identifier[72,75] name="foo"
          value: Identifier[77,80] name="bar"
  body[1]: VariableDeclaration[89,175] kind="const"
    declarations: VariableDeclarator[95,174]
      id: Identifier[95,113] name="objectWithComment2"
      init: ObjectExpression[154,172]
        properties: Property[160,168] kind="init"
          key: Identifier[160,163] name="foo"
          value: Identifier[165,168] name="bar"
```

## prints {"mode":"beautify"}: code

```
const objectWithComment = {
  foo: bar,
};

const objectWithComment2 = {
  foo: bar,
};
```

## prints {"mode":"minify"}: code

```
const objectWithComment={foo:bar};const objectWithComment2={foo:bar};
```

## prints {"mode":"copy"}: code

```
const objectWithComment = /** @type MyType */ (
  /* comment */
  {
    foo: bar
  }
);

const objectWithComment2 = /** @type MyType */ (  /* comment */  {
    foo: bar
  }
);

```
