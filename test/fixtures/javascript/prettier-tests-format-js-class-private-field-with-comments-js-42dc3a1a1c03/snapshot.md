## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,19|13,19]="foobar" =[20,21] comment[26,45|28,45|26,28]// num[50,51] +/-[52,53] comment[58,83|60,83|58,60]// num[88,89] ;[89,90] }[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body: ClassDeclaration[0,92]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,92]
      body: PropertyDefinition[12,90]
        key: PrivateIdentifier[12,19] name="foobar"
        value: BinaryExpression[50,89] operator="+"
          left: Literal[50,51] value=1 raw="1"
          right: Literal[88,89] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
class A {
  #foobar=1 + 2;
}
```

## prints {"mode":"minify"}: code

```
class A{#foobar=1+2}
```

## prints {"mode":"copy"}: code

```
class A {
  #foobar =
    // comment to break
    1 +
    // comment to break again
    2;
}

```
