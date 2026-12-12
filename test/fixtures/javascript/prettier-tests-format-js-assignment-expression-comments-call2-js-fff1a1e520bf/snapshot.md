## tokenizes: tokens

```
const[0,5] name[6,35] =[36,37] comment[38,44|40,44|38,40]// name[51,65] ([65,66] name[66,97] )[97,98] ;[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: VariableDeclaration[0,99] kind="const"
    declarations: VariableDeclarator[6,98]
      id: Identifier[6,35] name="kochabCooieGameOnOboleUnweave"
      init: CallExpression[51,98]
        callee: Identifier[51,65] name="rhubarbRhubarb"
        arguments: Identifier[66,97] name="annularCooeedSplicesWalksWayWay"
```

## prints {"mode":"beautify"}: code

```
const kochabCooieGameOnOboleUnweave =
  rhubarbRhubarb(annularCooeedSplicesWalksWayWay);
```

## prints {"mode":"minify"}: code

```
const kochabCooieGameOnOboleUnweave=rhubarbRhubarb(annularCooeedSplicesWalksWayWay);
```

## prints {"mode":"copy"}: code

```
const kochabCooieGameOnOboleUnweave = // ???
      rhubarbRhubarb(annularCooeedSplicesWalksWayWay);

```
