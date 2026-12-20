## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,16] ([16,17] )[17,18] {[19,20] comment[25,50|27,50|25,27]// }[53,54] comment[58,80|60,78|58,60]/* }[81,82] class[84,89] name[90,91] {[92,93] name[96,100] ([100,101] )[101,102] {[103,104] comment[109,134|111,134|109,111]// }[137,138] }[139,140] class[142,147] name[148,149] {[150,151] name[154,158] ([158,159] )[159,160] {[161,162] }[162,163] comment[166,191|168,191|166,168]// }[192,193] end=194
```

## parses: tree

```
Program[0,194] sourceType="module"
  body[0]: ClassDeclaration[0,82]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,82]
      body: MethodDefinition[12,54] kind="method"
        key: Identifier[12,16] name="test"
        value: FunctionExpression[16,54]
          body: BlockStatement[19,54]
  body[1]: ClassDeclaration[84,140]
    id: Identifier[90,91] name="B"
    body: ClassBody[92,140]
      body: MethodDefinition[96,138] kind="method"
        key: Identifier[96,100] name="test"
        value: FunctionExpression[100,138]
          body: BlockStatement[103,138]
  body[2]: ClassDeclaration[142,193]
    id: Identifier[148,149] name="C"
    body: ClassBody[150,193]
      body: MethodDefinition[154,163] kind="method"
        key: Identifier[154,158] name="test"
        value: FunctionExpression[158,163]
          body: BlockStatement[161,163]
```

## prints {"mode":"beautify"}: code

```
class A {
  test() {}
}

class B {
  test() {}
}

class C {
  test() {}
}
```

## prints {"mode":"minify"}: code

```
class A{test(){}}class B{test(){}}class C{test(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  test() {
    // this.member = 'value';
  }

  /* Trailing comment */
}

class B {
  test() {
    // this.member = 'value';
  }
}

class C {
  test() {}
  // this.member = 'value';
}

```
