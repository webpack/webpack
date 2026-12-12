## tokenizes: tokens

```
comment[0,20|2,18|0,2]/* var[21,24] name[25,29] =[30,31] true[32,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: VariableDeclaration[21,36] kind="var"
    declarations: VariableDeclarator[25,36]
      id: Identifier[25,29] name="test"
      init: Literal[32,36] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
var test = true;
```

## prints {"mode":"minify"}: code

```
var test=true;
```

## prints {"mode":"copy"}: code

```
/**
 * @prettier
 */
var test = true

```
