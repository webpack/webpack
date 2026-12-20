## tokenizes: tokens

```
const[0,5] {[6,7] comment[10,19|12,17|10,12]/* name[22,23] comment[26,35|28,33|26,28]/* ,[35,36] comment[39,50|41,48|39,41]/* }[51,52] comment[53,63|55,61|53,55]/* =[64,65] {[66,67] }[67,68] ;[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: VariableDeclaration[0,69] kind="const"
    declarations: VariableDeclarator[6,68]
      id: ObjectPattern[6,52]
        properties: Property[22,23] shorthand kind="init"
          key: Identifier[22,23] name="x"
          value: Identifier[22,23] name="x"
      init: ObjectExpression[66,68]
```

## prints {"mode":"beautify"}: code

```
const { x } = {};
```

## prints {"mode":"minify"}: code

```
const{x}={};
```

## prints {"mode":"copy"}: code

```
const {
  /* One */
  x
  /* Two */,
  /* Three */
} /* Four */ = {};
```
