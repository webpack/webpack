## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[8,16] :[16,17] ([18,19] this[19,23] .[23,24] name[24,32] =[33,34] name[35,43] )[43,44] ,[44,45] }[46,47] class[49,54] name[55,56] {[57,58] name[61,69] =[70,71] ([72,73] this[73,77] .[77,78] name[78,86] =[87,88] name[89,97] )[97,98] }[99,100] name[102,105] ([105,106] ([106,107] [[107,108] name[108,116] ][116,117] )[117,118] =>[119,121] ([122,123] {[123,124] name[127,135] :[135,136] ([137,138] this[138,142] .[142,143] name[143,151] =[152,153] name[154,162] )[162,163] ,[163,164] }[165,166] )[166,167] )[167,168] name[170,173] ([173,174] ([174,175] [[175,176] name[176,184] ][184,185] )[185,186] =>[187,189] class[190,195] name[196,197] {[197,198] name[201,209] =[210,211] ([212,213] this[213,217] .[217,218] name[218,226] =[227,228] name[229,237] )[237,238] }[239,240] )[240,241] end=242
```

## parses: tree

```
Program[0,242] sourceType="module"
  body[0]: ExpressionStatement[0,47]
    expression: AssignmentExpression[0,47] operator="="
      left: Identifier[0,1] name="a"
      right: ObjectExpression[4,47]
        properties: Property[8,44] kind="init"
          key: Identifier[8,16] name="resource"
          value: AssignmentExpression[19,43] operator="="
            left: MemberExpression[19,32]
              object: ThisExpression[19,23]
              property: Identifier[24,32] name="resource"
            right: Identifier[35,43] name="resource"
  body[1]: ClassDeclaration[49,100]
    id: Identifier[55,56] name="A"
    body: ClassBody[57,100]
      body: PropertyDefinition[61,98]
        key: Identifier[61,69] name="property"
        value: AssignmentExpression[73,97] operator="="
          left: MemberExpression[73,86]
            object: ThisExpression[73,77]
            property: Identifier[78,86] name="resource"
          right: Identifier[89,97] name="resource"
  body[2]: ExpressionStatement[102,168]
    expression: CallExpression[102,168]
      callee: Identifier[102,105] name="map"
      arguments: ArrowFunctionExpression[106,167] expression
        params: ArrayPattern[107,117]
          elements: Identifier[108,116] name="resource"
        body: ObjectExpression[123,166]
          properties: Property[127,163] kind="init"
            key: Identifier[127,135] name="resource"
            value: AssignmentExpression[138,162] operator="="
              left: MemberExpression[138,151]
                object: ThisExpression[138,142]
                property: Identifier[143,151] name="resource"
              right: Identifier[154,162] name="resource"
  body[3]: ExpressionStatement[170,241]
    expression: CallExpression[170,241]
      callee: Identifier[170,173] name="map"
      arguments: ArrowFunctionExpression[174,240] expression
        params: ArrayPattern[175,185]
          elements: Identifier[176,184] name="resource"
        body: ClassExpression[190,240]
          id: Identifier[196,197] name="A"
          body: ClassBody[197,240]
            body: PropertyDefinition[201,238]
              key: Identifier[201,209] name="resource"
              value: AssignmentExpression[213,237] operator="="
                left: MemberExpression[213,226]
                  object: ThisExpression[213,217]
                  property: Identifier[218,226] name="resource"
                right: Identifier[229,237] name="resource"
```

## prints {"mode":"beautify"}: code

```
a = {
  resource: this.resource = resource,
};

class A {
  property=this.resource = resource;
}

map(
  ([resource]) => (
    {
      resource: this.resource = resource,
    }
  )
);

map(
  ([resource]) => class A {
    resource=this.resource = resource;
  }
);
```

## prints {"mode":"minify"}: code

```
a={resource:this.resource=resource};class A{property=this.resource=resource}map(([resource])=>({resource:this.resource=resource}));map(([resource])=>class A{resource=this.resource=resource});
```

## prints {"mode":"copy"}: code

```
a = {
  resource: (this.resource = resource),
}

class A {
  property = (this.resource = resource)
}

map(([resource]) => ({
  resource: (this.resource = resource),
}))

map(([resource]) => class A{
  resource = (this.resource = resource)
})

```
