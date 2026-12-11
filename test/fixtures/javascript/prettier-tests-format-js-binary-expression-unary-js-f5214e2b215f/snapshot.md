## tokenizes: tokens

```
const[0,5] name[6,21] =[22,23] !/~[24,25] ([25,26] name[29,46] .[46,47] name[47,61] ==/!=/===/!==[62,65] num[66,67] &&[68,70] name[73,90] .[90,91] name[91,116] ==/!=/===/!==[117,120] num[121,122] )[123,124] ;[124,125] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body: VariableDeclaration[0,125] kind="const"
    declarations: VariableDeclarator[6,124]
      id: Identifier[6,21] name="anyTestFailures"
      init: UnaryExpression[24,124] prefix operator="!"
        argument: LogicalExpression[29,122] operator="&&"
          left: BinaryExpression[29,67] operator="==="
            left: MemberExpression[29,61]
              object: Identifier[29,46] name="aggregatedResults"
              property: Identifier[47,61] name="numFailedTests"
            right: Literal[66,67] value=0 raw="0"
          right: BinaryExpression[73,122] operator="==="
            left: MemberExpression[73,116]
              object: Identifier[73,90] name="aggregatedResults"
              property: Identifier[91,116] name="numRuntimeErrorTestSuites"
            right: Literal[121,122] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
const anyTestFailures =
  !(
      aggregatedResults.numFailedTests ===
        0 && aggregatedResults.numRuntimeErrorTestSuites === 0
    );
```

## prints {"mode":"minify"}: code

```
const anyTestFailures=!(aggregatedResults.numFailedTests===0&&aggregatedResults.numRuntimeErrorTestSuites===0);
```

## prints {"mode":"copy"}: code

```
const anyTestFailures = !(
  aggregatedResults.numFailedTests === 0 &&
  aggregatedResults.numRuntimeErrorTestSuites === 0
);

```
