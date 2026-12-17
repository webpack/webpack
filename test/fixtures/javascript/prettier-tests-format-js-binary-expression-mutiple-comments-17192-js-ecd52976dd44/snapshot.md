## tokenizes: tokens

```
name[0,9] =[10,11] name[14,29] &[30,31] comment[34,126|36,126|34,36]// comment[129,210|131,210|129,131]// comment[213,308|215,308|213,215]// {[311,312] name[313,318] :[318,319] name[320,327] }[328,329] ;[329,330] name[332,341] =[342,343] name[346,361] &[362,363] comment[364,456|366,456|364,366]// comment[459,540|461,540|459,461]// comment[543,638|545,638|543,545]// {[641,642] name[643,648] :[648,649] name[650,657] }[658,659] ;[659,660] end=661
```

## parses: tree

```
Program[0,661] sourceType="module"
  body[0]: ExpressionStatement[0,330]
    expression: AssignmentExpression[0,329] operator="="
      left: Identifier[0,9] name="ErrorLike"
      right: BinaryExpression[14,329] operator="&"
        left: Identifier[14,29] name="SerializedProps"
        right: ObjectExpression[311,329]
          properties: Property[313,327] kind="init"
            key: Identifier[313,318] name="cause"
            value: Identifier[320,327] name="unknown"
  body[1]: ExpressionStatement[332,660]
    expression: AssignmentExpression[332,659] operator="="
      left: Identifier[332,341] name="ErrorLike"
      right: BinaryExpression[346,659] operator="&"
        left: Identifier[346,361] name="SerializedProps"
        right: ObjectExpression[641,659]
          properties: Property[643,657] kind="init"
            key: Identifier[643,648] name="cause"
            value: Identifier[650,657] name="unknown"
```

## prints {"mode":"beautify"}: code

```
ErrorLike = SerializedProps & { cause: unknown };

ErrorLike = SerializedProps & { cause: unknown };
```

## prints {"mode":"minify"}: code

```
ErrorLike=SerializedProps&{cause:unknown};ErrorLike=SerializedProps&{cause:unknown};
```

## prints {"mode":"copy"}: code

```
ErrorLike =
  SerializedProps &
  // cause is a new addition to Error that is not yet available in all runtimes. We have added
  // it to try and pinpoint additional reasoning for failures such as Node's fetch.
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause
  { cause: unknown };

ErrorLike =
  SerializedProps & // cause is a new addition to Error that is not yet available in all runtimes. We have added
  // it to try and pinpoint additional reasoning for failures such as Node's fetch.
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause
  { cause: unknown };

```
