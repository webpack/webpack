## tokenizes: tokens

```
const[0,5] name[6,24] =[25,26] ([27,28] name[33,49] .[49,50] name[50,73] +/-[76,77] name[78,96] .[96,97] name[97,120] )[121,122] .[122,123] name[123,130] ([130,131] num[131,132] )[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body: VariableDeclaration[0,133] kind="const"
    declarations: VariableDeclarator[6,133]
      id: Identifier[6,24] name="areaPercentageDiff"
      init: CallExpression[27,133]
        callee: MemberExpression[27,130]
          object: BinaryExpression[33,120] operator="-"
            left: MemberExpression[33,73]
              object: Identifier[33,49] name="topRankedZoneFit"
              property: Identifier[50,73] name="areaPercentageRemaining"
            right: MemberExpression[78,120]
              object: Identifier[78,96] name="previousZoneFitNow"
              property: Identifier[97,120] name="areaPercentageRemaining"
          property: Identifier[123,130] name="toFixed"
        arguments: Literal[131,132] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const areaPercentageDiff =
  (
      topRankedZoneFit.areaPercentageRemaining - previousZoneFitNow.areaPercentageRemaining
    ).toFixed(2);
```

## prints {"mode":"minify"}: code

```
const areaPercentageDiff=(topRankedZoneFit.areaPercentageRemaining-previousZoneFitNow.areaPercentageRemaining).toFixed(2);
```

## prints {"mode":"copy"}: code

```
const areaPercentageDiff = (
    topRankedZoneFit.areaPercentageRemaining
  - previousZoneFitNow.areaPercentageRemaining
).toFixed(2)

```
