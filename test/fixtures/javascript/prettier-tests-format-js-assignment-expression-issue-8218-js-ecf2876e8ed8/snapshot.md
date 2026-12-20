## tokenizes: tokens

```
const[0,5] name[6,23] =[24,25] name[26,32] .[32,33] name[33,60] .[60,61] name[61,90] ;[90,91] const[93,98] name[99,116] =[117,118] name[121,127] .[127,128] name[128,155] .[155,156] name[156,185] ([185,186] )[186,187] ;[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: VariableDeclaration[0,91] kind="const"
    declarations: VariableDeclarator[6,90]
      id: Identifier[6,23] name="pendingIndicators"
      init: MemberExpression[26,90]
        object: MemberExpression[26,60]
          object: Identifier[26,32] name="shield"
          property: Identifier[33,60] name="alarmGeneratorConfiguration"
        property: Identifier[61,90] name="getPendingVersionColumnValues"
  body[1]: VariableDeclaration[93,188] kind="const"
    declarations: VariableDeclarator[99,187]
      id: Identifier[99,116] name="pendingIndicatorz"
      init: CallExpression[121,187]
        callee: MemberExpression[121,185]
          object: MemberExpression[121,155]
            object: Identifier[121,127] name="shield"
            property: Identifier[128,155] name="alarmGeneratorConfiguration"
          property: Identifier[156,185] name="getPendingVersionColumnValues"
```

## prints {"mode":"beautify"}: code

```
const pendingIndicators =
  shield.alarmGeneratorConfiguration.getPendingVersionColumnValues;

const pendingIndicatorz =
  shield.alarmGeneratorConfiguration.getPendingVersionColumnValues();
```

## prints {"mode":"minify"}: code

```
const pendingIndicators=shield.alarmGeneratorConfiguration.getPendingVersionColumnValues;const pendingIndicatorz=shield.alarmGeneratorConfiguration.getPendingVersionColumnValues();
```

## prints {"mode":"copy"}: code

```
const pendingIndicators = shield.alarmGeneratorConfiguration.getPendingVersionColumnValues;

const pendingIndicatorz =
  shield.alarmGeneratorConfiguration.getPendingVersionColumnValues();

```
