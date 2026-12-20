## tokenizes: tokens

```
const[0,5] {[6,7] name[8,11] ,[11,12] name[13,16] :[16,17] name[18,33] ,[33,34] name[35,44] }[45,46] =[47,48] name[49,68] ([68,69] string[69,74|70,73]="foo" )[74,75] ([75,76] string[76,81|77,80]="bar" )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: VariableDeclaration[0,83] kind="const"
    declarations: VariableDeclarator[6,82]
      id: ObjectPattern[6,46]
        properties[0]: Property[8,11] shorthand kind="init"
          key: Identifier[8,11] name="foo"
          value: Identifier[8,11] name="foo"
        properties[1]: Property[13,33] kind="init"
          key: Identifier[13,16] name="bar"
          value: Identifier[18,33] name="bazAndSomething"
        properties[2]: Property[35,44] shorthand kind="init"
          key: Identifier[35,44] name="quxIsLong"
          value: Identifier[35,44] name="quxIsLong"
      init: CallExpression[49,82]
        callee: CallExpression[49,75]
          callee: Identifier[49,68] name="someBigFunctionName"
          arguments: Literal[69,74] value="foo" raw="\"foo\""
        arguments: Literal[76,81] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
const { foo, bar: bazAndSomething, quxIsLong } =
  someBigFunctionName("foo")("bar");
```

## prints {"mode":"minify"}: code

```
const{foo,bar:bazAndSomething,quxIsLong}=someBigFunctionName("foo")("bar");
```

## prints {"mode":"copy"}: code

```
const { foo, bar: bazAndSomething, quxIsLong } = someBigFunctionName("foo")("bar");

```
