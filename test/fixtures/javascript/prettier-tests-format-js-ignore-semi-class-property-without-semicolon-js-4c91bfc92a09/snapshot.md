## tokenizes: tokens

```
class[0,5] name[6,22] {[23,24] comment[27,45|29,45|27,29]// name[48,49] comment[52,70|54,70|52,54]// privateId[73,75|74,75]="b" comment[78,96|80,96|78,80]// name[99,100] comment[101,114|103,112|101,103]/* }[115,116] class[118,123] name[124,137] {[138,139] comment[142,160|144,160|142,144]// name[163,164] ;[164,165] comment[168,186|170,186|168,170]// privateId[189,191|190,191]="b" ;[191,192] comment[195,213|197,213|195,197]// name[216,217] comment[218,231|220,229|218,220]/* ;[231,232] }[233,234] end=235
```

## parses: tree

```
Program[0,235] sourceType="module"
  body[0]: ClassDeclaration[0,116]
    id: Identifier[6,22] name="WithoutSemicolon"
    body: ClassBody[23,116]
      body[0]: PropertyDefinition[48,49]
        key: Identifier[48,49] name="a"
      body[1]: PropertyDefinition[73,75]
        key: PrivateIdentifier[73,75] name="b"
      body[2]: PropertyDefinition[99,100]
        key: Identifier[99,100] name="c"
  body[1]: ClassDeclaration[118,234]
    id: Identifier[124,137] name="WithSemicolon"
    body: ClassBody[138,234]
      body[0]: PropertyDefinition[163,165]
        key: Identifier[163,164] name="a"
      body[1]: PropertyDefinition[189,192]
        key: PrivateIdentifier[189,191] name="b"
      body[2]: PropertyDefinition[216,232]
        key: Identifier[216,217] name="c"
```

## prints {"mode":"beautify"}: code

```
class WithoutSemicolon {
  a;
  #b;
  c;
}

class WithSemicolon {
  a;
  #b;
  c;
}
```

## prints {"mode":"minify"}: code

```
class WithoutSemicolon{a;#b;c}class WithSemicolon{a;#b;c}
```

## prints {"mode":"copy"}: code

```
class WithoutSemicolon {
  // prettier-ignore
  a
  // prettier-ignore
  #b
  // prettier-ignore
  c /* comment */
}

class WithSemicolon {
  // prettier-ignore
  a;
  // prettier-ignore
  #b;
  // prettier-ignore
  c /* comment */;
}

```
