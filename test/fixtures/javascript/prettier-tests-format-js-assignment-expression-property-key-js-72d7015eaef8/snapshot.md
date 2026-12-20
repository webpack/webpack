## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] [[8,9] this[9,13] .[13,14] name[14,22] =[23,24] name[25,33] ][33,34] :[34,35] num[36,37] ,[37,38] }[39,40] class[42,47] name[48,49] {[50,51] [[54,55] this[55,59] .[59,60] name[60,68] =[69,70] name[71,79] ][79,80] =[81,82] num[83,84] ;[84,85] [[89,90] this[90,94] .[94,95] name[95,103] =[104,105] name[106,114] ][114,115] ([115,116] )[116,117] {[118,119] }[123,124] }[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body[0]: ExpressionStatement[0,40]
    expression: AssignmentExpression[0,40] operator="="
      left: Identifier[0,1] name="a"
      right: ObjectExpression[4,40]
        properties: Property[8,37] computed kind="init"
          key: AssignmentExpression[9,33] operator="="
            left: MemberExpression[9,22]
              object: ThisExpression[9,13]
              property: Identifier[14,22] name="resource"
            right: Identifier[25,33] name="resource"
          value: Literal[36,37] value=1 raw="1"
  body[1]: ClassDeclaration[42,126]
    id: Identifier[48,49] name="A"
    body: ClassBody[50,126]
      body[0]: PropertyDefinition[54,85] computed
        key: AssignmentExpression[55,79] operator="="
          left: MemberExpression[55,68]
            object: ThisExpression[55,59]
            property: Identifier[60,68] name="resource"
          right: Identifier[71,79] name="resource"
        value: Literal[83,84] value=1 raw="1"
      body[1]: MethodDefinition[89,124] computed kind="method"
        key: AssignmentExpression[90,114] operator="="
          left: MemberExpression[90,103]
            object: ThisExpression[90,94]
            property: Identifier[95,103] name="resource"
          right: Identifier[106,114] name="resource"
        value: FunctionExpression[115,124]
          body: BlockStatement[118,124]
```

## prints {"mode":"beautify"}: code

```
a = {
  [this.resource = resource]: 1,
};

class A {
  [this.resource = resource]=1;
  [this.resource = resource]() {}
}
```

## prints {"mode":"minify"}: code

```
a={[this.resource=resource]:1};class A{[this.resource=resource]=1;[this.resource=resource](){}}
```

## prints {"mode":"copy"}: code

```
a = {
  [this.resource = resource]: 1,
}

class A {
  [this.resource = resource] = 1;

  [this.resource = resource]() {

  }
}

```
