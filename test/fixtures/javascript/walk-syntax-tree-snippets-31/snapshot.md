## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* comment[8,12|10,12|8,10]// name[13,15] ([15,16] num[16,17] )[17,18] ;[18,19] comment[20,25|22,23|20,22]/* export[26,32] comment[33,40|35,38|33,35]/* function[41,49] name[50,52] ([52,53] )[53,54] {[55,56] }[56,57] name[58,64] :[64,65] comment[66,73|68,71|66,68]/* name[74,76] ([76,77] num[77,78] )[78,79] ;[79,80] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: ExpressionStatement[13,19]
    expression: CallExpression[13,18]
      callee: Identifier[13,15] name="fn"
      arguments: Literal[16,17] value=1 raw="1"
  body[1]: ExportNamedDeclaration[26,57]
    declaration: FunctionDeclaration[41,57]
      id: Identifier[50,52] name="ef"
      body: BlockStatement[55,57]
  body[2]: LabeledStatement[58,80]
    label: Identifier[58,64] name="label2"
    body: ExpressionStatement[74,80]
      expression: CallExpression[74,79]
        callee: Identifier[74,76] name="fn"
        arguments: Literal[77,78] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
fn(1);
export function ef() {}
label2: fn(2);
```

## prints {"mode":"minify"}: code

```
fn(1);export function ef(){}label2:fn(2);
```

## prints {"mode":"copy"}: code

```
/* a */ // b
fn(1); /*c*/ export /* d */ function ef() {} label2: /* e */ fn(2);
```
