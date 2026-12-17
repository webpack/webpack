## tokenizes: tokens

```
if[0,2] ([3,4] function[4,12] ([12,13] )[13,14] {[14,15] return[15,21] comment[22,31|24,29|22,24]/* num[32,33] }[33,34] &&[35,37] num[38,39] )[39,40] ;[40,41] if[41,43] ([44,45] {[45,46] name[46,47] :[47,48] comment[48,54|50,52|48,50]/* num[54,55] }[55,56] &&[57,59] num[60,61] )[61,62] ;[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: IfStatement[0,41]
    test: LogicalExpression[4,39] operator="&&"
      left: FunctionExpression[4,34]
        body: BlockStatement[14,34]
          body: ReturnStatement[15,33]
            argument: Literal[32,33] value=1 raw="1"
      right: Literal[38,39] value=1 raw="1"
    consequent: EmptyStatement[40,41]
  body[1]: IfStatement[41,63]
    test: LogicalExpression[45,61] operator="&&"
      left: ObjectExpression[45,56]
        properties: Property[46,55] kind="init"
          key: Identifier[46,47] name="a"
          value: Literal[54,55] value=1 raw="1"
      right: Literal[60,61] value=1 raw="1"
    consequent: EmptyStatement[62,63]
```

## prints {"mode":"beautify"}: code

```
if (
  function () {
      return 1;
    } &&
    1
) ;
if ({ a: 1 } && 1) ;
```

## prints {"mode":"minify"}: code

```
if(function(){return 1}&&1);if({a:1}&&1);
```

## prints {"mode":"minify","compress":{}}: code

```
(function(){/*!keep*/return 1});({a:/*!k*/1});
```

## prints {"mode":"copy"}: code

```
if (function(){return /*!keep*/ 1} && 1);if ({a:/*!k*/1} && 1);
```
