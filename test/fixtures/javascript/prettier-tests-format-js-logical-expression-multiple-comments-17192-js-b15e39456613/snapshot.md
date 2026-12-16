## tokenizes: tokens

```
name[0,9] =[10,11] name[14,29] &&[30,32] comment[35,127|37,127|35,37]// comment[130,211|132,211|130,132]// comment[214,309|216,309|214,216]// {[312,313] name[314,319] :[319,320] name[321,328] }[329,330] ;[330,331] name[333,342] =[343,344] name[347,362] &&[363,365] comment[366,458|368,458|366,368]// comment[461,542|463,542|461,463]// comment[545,640|547,640|545,547]// {[643,644] name[645,650] :[650,651] name[652,659] }[660,661] ;[661,662] end=663
```

## parses: tree

```
Program[0,663] sourceType="module"
  body[0]: ExpressionStatement[0,331]
    expression: AssignmentExpression[0,330] operator="="
      left: Identifier[0,9] name="ErrorLike"
      right: LogicalExpression[14,330] operator="&&"
        left: Identifier[14,29] name="SerializedProps"
        right: ObjectExpression[312,330]
          properties: Property[314,328] kind="init"
            key: Identifier[314,319] name="cause"
            value: Identifier[321,328] name="unknown"
  body[1]: ExpressionStatement[333,662]
    expression: AssignmentExpression[333,661] operator="="
      left: Identifier[333,342] name="ErrorLike"
      right: LogicalExpression[347,661] operator="&&"
        left: Identifier[347,362] name="SerializedProps"
        right: ObjectExpression[643,661]
          properties: Property[645,659] kind="init"
            key: Identifier[645,650] name="cause"
            value: Identifier[652,659] name="unknown"
```

## prints {"mode":"beautify"}: code

```
ErrorLike = SerializedProps && { cause: unknown };

ErrorLike = SerializedProps && { cause: unknown };
```

## prints {"mode":"minify"}: code

```
ErrorLike=SerializedProps&&{cause:unknown};ErrorLike=SerializedProps&&{cause:unknown};
```

## prints {"mode":"copy"}: code

```
ErrorLike =
  SerializedProps &&
  // cause is a new addition to Error that is not yet available in all runtimes. We have added
  // it to try and pinpoint additional reasoning for failures such as Node's fetch.
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause
  { cause: unknown };

ErrorLike =
  SerializedProps && // cause is a new addition to Error that is not yet available in all runtimes. We have added
  // it to try and pinpoint additional reasoning for failures such as Node's fetch.
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause
  { cause: unknown };

```
