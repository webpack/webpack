## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,17] .[17,18] name[18,21] ([21,22] name[22,26] =>[27,29] ([30,31] </>/<=/>=[34,35] name[35,38] name[39,48] =[48,49] string[49,59|50,58]="whatever" </>/<=/>=[59,60] </>/<=/>=[65,66] name[66,70] </>/<=/>=[70,71] {[71,72] name[72,80] }[80,81] </>/<=/>=[81,82] error[83,88]:unterminated-reg-exp end=83
```

## parses: tree

```
undefined
```

## parses: errors

```
error[34,35]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:2)
```
