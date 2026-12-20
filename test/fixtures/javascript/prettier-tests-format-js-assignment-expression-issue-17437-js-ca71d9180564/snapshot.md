## tokenizes: tokens

```
name[0,45] =[46,47] name[48,76] =[82,83] true[84,88] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: ExpressionStatement[0,88]
    expression: AssignmentExpression[0,88] operator="="
      left: Identifier[0,45] name="didScheduleRenderPhaseUpdateDuringThisPassFoo"
      right: AssignmentExpression[48,88] operator="="
        left: Identifier[48,76] name="didScheduleRenderPhaseUpdate"
        right: Literal[84,88] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
didScheduleRenderPhaseUpdateDuringThisPassFoo =
  didScheduleRenderPhaseUpdate = true;
```

## prints {"mode":"minify"}: code

```
didScheduleRenderPhaseUpdateDuringThisPassFoo=didScheduleRenderPhaseUpdate=true;
```

## prints {"mode":"copy"}: code

```
didScheduleRenderPhaseUpdateDuringThisPassFoo =
didScheduleRenderPhaseUpdate
     = true

```
